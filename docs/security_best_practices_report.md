# Security Audit Report — Vedora `app/`

**Scope:** `app/` (Expo SDK 58 / React Native 0.88 / React 19 / expo-router, web output `server`)
**Source ref:** `7c25253` (worktree clean for `app/` at audit time)
**Method:** `security-best-practices` (React + general web-frontend references) × `security-audit` (full-audit discipline, `quick`-profile static pass). Every TS/TSX file read (2,837 lines); sink/secret/import searches run across the tree. No target code was executed and no deployed endpoint was probed — facts outside the repo are listed as *Needs validation*, not assumed.
**Structured artifacts:** `~/security-audit-skill/reels/run-1/` (`findings.json`, `coverage-ledger.json` — both pass the skill's validators, 14 findings / 18 coverage units)

## Executive summary

This is a local-only scripture reader: no accounts, no auth, no backend calls in shipped code, no WebView, no OTA updates, and no user-generated content exchanged between users. That small trust surface is reflected in the result: **no critical, high, or medium findings.** SQL is parameterized everywhere, secrets are not tracked in git, the lockfile is integrity-pinned, remote audio URL construction enforces HTTPS, and the one `dangerouslySetInnerHTML` uses a static literal.

What remains is hygiene and unverifiable-outside-the-repo posture: dead Supabase scaffolding and unused dependencies, a shipped Expo template screen, plaintext SQLite whose OS-backup exposure cannot be confirmed from source, and web security headers that live (or don't) at the hosting layer.

| Severity | Count |
| --- | --- |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 0 |
| Informational (confirmed) | 5 |
| Needs validation | 4 |
| Candidates investigated and rejected | 5 |

---

## Informational (confirmed, source-visible)

### F-01 — Dead Supabase client (`app/src/services/supabase.ts:1`)
`createClient(supabaseUrl, supabaseAnonKey)` exists but **no file imports it**. The `@supabase/supabase-js` dependency and `EXPO_PUBLIC_SUPABASE_*` env pattern currently do nothing; the risk is future wiring without a row-level-security design (public env vars are public — REACT-CONFIG-001).
**Fix:** delete `src/services/supabase.ts`, the dependency, and the two `.env.example` lines until a backend feature is designed. Never place a service-role key in any `EXPO_PUBLIC_*` variable.
Fingerprint: `app/src/services/supabase.ts:1:dead-supabase-client`

### F-02 — Unused direct dependencies (`app/package.json:7`)
`@shopify/flash-list`, `@tanstack/react-query`, `zustand`, `zod`, `expo-haptics`, `expo-constants` are declared but imported nowhere (Expo peer-required packages such as `react-native-screens`/`gesture-handler`/`worklets`/`react-native-web` excluded). Each unused package still runs install scripts and inflates the audit tree (612 lockfile packages).
**Fix:** remove the truly unused ones (verify against `expo install --fix` peer requirements), re-run typecheck + tests.
Fingerprint: `app/package.json:7:unused-direct-dependencies`

### F-03 — Shipped template screen + unvalidated link helper (`app/components/ExternalLink.tsx:18`)
`app/modal.tsx` is the untouched Expo template screen, still registered at `app/app/_layout.tsx:61`. Its `ExternalLink` calls `WebBrowser.openBrowserAsync(props.href)` with no scheme/host check; today the only caller passes a static `docs.expo.io` URL, so this is a latent unsafe pattern, not an exploit.
**Fix:** delete `modal.tsx`, `EditScreenInfo`, `ExternalLink`, and the `Stack.Screen` registration. If kept, parse the URL and require `https:` + host allowlist.
Fingerprint: `app/components/ExternalLink.tsx:18:unvalidated-external-link-template`

### F-04 — Corpus trusted by type cast, no runtime validation (`app/src/repositories/gita.repository.ts:4`)
`bundledCorpus as GitaCorpus` with no schema check, although `zod` is already a dependency (currently unused, see F-02). The corpus is a 786K generated asset from an external publisher; a malformed regeneration would crash screens. React/RN `Text` escaping means this cannot become XSS.
**Fix:** validate `corpus.json` with a zod schema at build/test time (extend `tests/gita-corpus.test.mjs`).
Fingerprint: `app/src/repositories/gita.repository.ts:4:unvalidated-corpus-cast`

### F-05 — Raw errors logged in production (`app/app/(tabs)/index.tsx:46`)
23 `console.error/warn` sites log raw caught error objects. No analytics/crash sink exists, so logs stay on-device; impact is local log disclosure of paths/DB errors only.
**Fix:** no-op logger outside `__DEV__`, or static messages without error objects in production.
Fingerprint: `app-tabs-index.tsx:46:production-console-errors`

---

## Needs validation (blocked on facts outside this repo — no severity assigned)

### NV-01 — Plaintext SQLite vs OS/cloud backup
`vedora.db` (reading history, bookmarks, streaks) is unencrypted (`app/src/repositories/bookmark.repository.ts:10`), and `app.json` sets no `android.allowBackup`/exclusion rules. No `android/` folder exists (CNG), so the merged manifest is unobservable here — yet the UI promises data "stays on this device" (`app/app/settings.tsx:146`).
**Owner check:** run `expo prebuild` in a disposable copy, inspect `AndroidManifest.xml` (`allowBackup`, data-extraction rules) and iOS backup inclusion; set `allowBackup: false` or DB exclusions if the DB is backed up, or amend the privacy copy. Test restore with dummy data only.

### NV-02 — Supabase RLS posture
No backend, migrations, or RLS exist in-repo. Any future use of the F-01 client depends entirely on dashboard policies.
**Owner check:** RLS enabled + least-privilege policies on every table; confirm EAS env holds only the anon key.

### NV-03 — Web security headers / CSP
`app/app/+html.tsx:8` sets no CSP, `Referrer-Policy`, or `frame-ancestors`. Defense-in-depth only (no cookies/auth, escaped rendering), but deployed headers are hosting-layer facts.
**Owner check:** `curl -I` the deployed origin; add `Content-Security-Policy: default-src 'self'`, `Referrer-Policy`, and `frame-ancestors 'self'` at the host/edge.

### NV-04 — Remote audio integrity
`getChapterRecitationUrl` correctly enforces `https:` and chapter 1–18 (`app/src/features/audio/recitation.ts:10-15`), but the configured host/files (`EXPO_PUBLIC_GITA_AUDIO_BASE_URL`, env-only) have no checksum pinning.
**Owner check:** verify host TLS and record SHA-256 for `chapter-1.mp3`…`chapter-18.mp3` at release; diff on updates.

---

## Candidates investigated and rejected (evidence-backed)

| # | Candidate | Why rejected |
| --- | --- | --- |
| R-01 | SQL injection via refs/dates/chapter | All queries parameterized; chapter integer-validated 1–18 (`bookmark.repository.ts:48`); limits/goals clamped |
| R-02 | DOM XSS via `dangerouslySetInnerHTML` | Sole sink (`+html.tsx:23`) renders a static CSS literal (`:31-39`); all text via escaping `Text`; no `eval`/`WebView`/`innerHTML` anywhere |
| R-03 | Open redirect | All `Linking.openURL` targets are static literals or the bundled corpus URL; no user input reaches a navigation sink |
| R-04 | Deep-link (`vedora://`) abuse | Params only select read-only views (`verse/[ref].tsx:13`); date strictly validated (`history.tsx:15-20`); no mutating/privileged action |
| R-05 | Regex injection / ReDoS in search | Query matched with literal `includes()` (`gita.repository.ts:60`); all regexes static; results capped |

## Positive controls observed

- Parameterized SQLite everywhere; input validation at boundaries (chapter range, date format, goal clamp 1–10, reminder hour/minute via modulo picker).
- HTTPS-only enforcement for remote audio URLs; integer-validated chapter path segment.
- No secrets tracked: `.env` covered by root `.gitignore:6-8`; `.env.example` holds placeholders only.
- Lockfile v3: 612 packages, all `registry.npmjs.org`, all integrity hashes present; offline `npm audit` cache: 0 known vulnerabilities (re-run online in CI for freshness).
- No `expo-updates` (no OTA channel to hijack), no WebView/native bridge, no analytics/crash SDKs, no third-party JS on web.
- Notifications: permission-gated, local-only, static route payload.
- Share/export flows send only public scripture text, always user-initiated.
- Privacy copy accurately describes local-only storage and history-clearing actually deletes the rows (`bookmark.repository.ts:92-98`).

## Coverage statement

18 coverage units across local DB, navigation/deep links, web DOM, search, bundled data, network client, dependencies, remote media, logs, notifications, share/export, secrets, and update channel — see `coverage-ledger.json` in the run directory. This was a scoped static pass over `app/` at one commit; it does not imply the rest of the `reels/` workspace, the Supabase backend, EAS signing, or deployed web hosting are sound.
