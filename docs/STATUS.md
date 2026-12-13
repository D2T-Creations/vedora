# Project status

**Last updated:** 2026-12-14  
**Overall:** Vedora mobile foundation and first reading experience implemented; canonical 700-verse corpus integrated.

## Current workspace
- Root: `reels/`
- Mobile app: `app/`
- Web workspace: `web/` (Next.js 16 + React 19 + TypeScript + Tailwind, initialized; product scope — marketing site, reader, or admin — still to be decided)
- Backend: `supabase/` (Supabase-first; no separate API server currently)
- Framework: Expo SDK 58, React Native 0.88, React 19, TypeScript 6, Expo Router; `web/` uses Next.js 16.5.1, React 19.3.1, TypeScript 5, Tailwind CSS 4.
- Template: Expo Router tabs.
- Node used for scaffold: v22.19.0 from `~/.nvm/versions/node/v22.19.0/bin`.
- Root system Node resolves to v18.13.0; use Node 22 for Expo commands.

## Completed
- [x] Initialized `app/` with `create-expo-app --template tabs` (renamed from `mobile/`).
- [x] Renamed package to `gita-reels-app` and refreshed package lock.
- [x] Added `web/` placeholder and `supabase/{migrations,functions,seed}/` structure.
- [x] Installed template dependencies.
- [x] Added initial product, architecture, schema, flow, design, plan and engineering rules documentation.

## In progress / not done
- [x] Installed Expo-compatible Gesture Handler, FlashList, Image, Audio, SQLite, Notifications, Haptics and Asset modules.
- [x] Added Supabase client, TanStack Query, Zustand and Zod dependencies.
- [x] Added initial `src/` feature structure, theme tokens, Verse type, Supabase client placeholder and `.env.example`.
- [x] Imported canonical 700-verse corpus from existing GitaLock dataset into `app/src/data/gita/corpus.json`.
- [x] Added typed Gita repository for all verses, chapter lookup, verse lookup and corpus metadata.
- [x] Recorded source attribution, licensing notes and checksum in `docs/GITA_CONTENT_SOURCE.md`.
- [x] Validated corpus: 700 unique references across 18 chapters; required text fields populated.
- [x] TypeScript check passes (`npm run typecheck`).
- [x] Expo Doctor passes (20/20 checks).
- [x] Replace starter template screens with Vedora reading feed and chapter browser using the bundled corpus.
- [x] Add swipe-paged verse feed with Sanskrit, IAST, English/Hindi meaning switch and in-session save interaction.
- [x] Apply Vedora dark devotional theme and app branding.
- [x] Persist saved verses locally with Expo SQLite and add a Saved tab.
- [x] Add chapter-to-verse navigation and individual verse detail screens.
- [x] Display corpus publisher and source attribution on verse detail screens.
- [x] Persist the last-read verse locally and resume the feed at that position after restart.
- [x] Add Node.js test-runner checks for corpus totals, references, translations, chapter counts and ordering.
- [x] Add repository contract checks for SQLite bookmarks and reading progress.
- [x] Review scripture source terms, document redistribution release gates and make verse-source attribution link clickable.
- [x] Add native verse sharing with Sanskrit, transliteration, selected translation and source attribution.
- [x] Add deterministic daily verse selection and a dedicated daily verse screen with language switch, save and share actions.
- [x] Add opt-in local daily reading reminders, persisted reminder preferences and a settings screen with 15-minute time controls.
- [x] Track distinct verses read per local day, calculate current/best reading streaks and persist an adjustable daily verse goal (1–10).
- [x] Add offline search across Sanskrit, IAST, English, Hindi, verse references, chapter names and related term definitions.
- [x] Add chapter-level audio player, 18-chapter playlist/navigation, seek controls, playback progress and app-background pause handling; recording URLs remain unset until licensed media is approved.
- [x] Add shareable verse-card screen with English/Hindi switch, PNG export and native share sheet.
- [x] Improve core-screen accessibility labels, translation selector states, live progress announcements and primary touch target sizes; full screen-reader/device audit remains open.
- [x] Defer full-corpus search matching while typing and tune virtualized search-list batches to reduce UI-thread pressure; device profiling remains open.
- [x] Optimize the 700-verse feed's chapter metadata lookup and stabilize its fixed-height item-layout callback; keep native font scaling enabled.
- [x] Allow verse content to scroll inside the feed card when system text scaling makes Sanskrit or translations exceed the available space; native font scaling remains enabled.
- [x] Add GitHub Actions checks for mobile tests, TypeScript and Android export; add EAS internal APK and production AAB profiles. EAS cloud builds still require owner account setup and credentials.
- [x] Configure GitHub Actions checkout to initialize SHA-256 repositories correctly and verify the checked-out object format before running mobile checks.
- [x] Draft implementation-specific privacy and terms documents; both remain pre-release drafts with operator/contact/legal review placeholders.
- [x] Define a traceable content correction workflow and structured GitHub issue template; no public in-app reporting channel or response-time commitment exists yet.
- [x] Add an in-app About & Sources screen with live corpus metadata, source link, cautious translation-rights note, and GitHub correction-report link.
- [x] Add a local reading history screen with date grouping, verse previews, retry/empty states, and direct navigation to recorded verses.
- [x] Add chapter-browser progress bars and accessible read counts based on unique verses recorded in local reading activity.
- [x] Add a local reading insights screen showing unique verses explored, completed chapters, reading days and current/best streaks; data stays on-device.
- [x] Add chapter-level explored markers, progress bar and a continue-reading action that opens the first unread verse.
- [x] Add a 28-day activity calendar to reading insights, with active reading days and a today marker.
- [x] Make each calendar day open its date-filtered local reading history, including an empty-day state.
- [x] Show a home-screen resume action for the last-read verse and jump back to it in the feed.
- [x] Add a confirmed local reading-history reset; saved verses and reminder preferences remain intact.
- [x] Add a repeatable Android release QA checklist covering reading, local data, accessibility, notifications, sharing, audio and offline behavior; physical-device execution remains pending.
- [x] Initialized `web/` with `create-next-app` (Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind CSS 4, ESLint, App Router in `src/app/`); lint, typecheck and production build pass, dev server smoke-tested (HTTP 200 on port 3000).
- [ ] Create Supabase migrations and content import pipeline.
- [ ] Add tests, linting, EAS configuration and CI.
- [ ] Complete privacy/terms review, publish stable policy URLs, and add in-app/store links.

## Known issues
- Initial `npx create-expo-app` failed under `/usr/local/bin/node` v18.13.0 (`ReferenceError: File is not defined`). Retried successfully with Node v22.19.0 via NVM.
- Workspace root did not contain a Git repository before scaffold. Expo created a Git repository inside `app/`; decide whether to use a single root repository and consolidate Git metadata before normal commits. Do not delete the nested `.git` directory without explicit review.
- Scaffold install reported 3 moderate npm audit findings. Review with `npm audit` before attempting automatic fixes; do not use `--force` blindly.
- No Supabase project, credentials, or licensed media has been configured. The initial scripture corpus is bundled locally.
- No separate `api/` service exists. Supabase currently provides the backend. Add a custom API service only when substantial custom server-side logic (for example, the grounded AI assistant) requires it.

## Next action
Run physical-device checks for large system text, nested feed/content scrolling, TalkBack and low-end Android rendering; then verify an EAS preview build under the owner's Expo account. Keep the bundled corpus and SQLite as the offline-first foundation; defer Supabase until accounts and cross-device sync are in scope.