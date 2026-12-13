# Development plan

## Phase 0 — Foundation (current)
- [x] Create Expo Router tabs application in `app/`.
- [x] Reserve `web/` for the future web experience.
- [x] Initialize `web/` with Next.js + TypeScript (App Router, Tailwind, ESLint); decide web scope (marketing site, reader, or admin).
- [x] Create root `supabase/` workspace for migrations, functions and seed content.
- [ ] Install and verify core mobile dependencies.
- [ ] Add app source structure, theme and environment example.
- [ ] Add lint/typecheck/test scripts and baseline checks.
- [ ] Document architecture, product, schema, design, flows and rules.

## Phase 1 — Content foundation
- [ ] Select a canonical Gita edition and approved content sources.
- [ ] Verify licenses for Sanskrit text, translations, commentaries, audio and artwork.
- [ ] Create Supabase project and migrations under `supabase/migrations/`.
- [ ] Import all chapters/verses with validation and provenance.
- [ ] Build chapter/verse repository and local cache.

## Phase 2 — Core reading experience
- [ ] Build app shell and bottom navigation.
- [ ] Build paginated verse feed and bounded prefetch.
- [ ] Build verse detail and language switching.
- [ ] Implement like/bookmark and local persistence.
- [ ] Build Explore chapter and topic navigation.
- [x] Add offline full-text search across all 700 verses, translations and related terms.

## Phase 3 — Engagement and accessibility
- [x] Daily verse and opt-in notifications.
- [x] Add chapter recitation playlist, chapter navigation, playback controls and safe app-background pause (recordings remain gated on licensing).
- [x] Share card generation and native share sheet.
- [x] Reading progress and gentle goals.
- [ ] Complete accessibility, localization and low-end Android optimization (core labels/touch targets added; search defers matching, feed chapter lookup/layout callbacks are memoized, and verse text can scroll within its card when enlarged).

## Phase 4 — Release readiness
- [ ] Publish reviewed privacy policy and terms; pre-release drafts now exist in `docs/PRIVACY_POLICY_DRAFT.md` and `docs/TERMS_OF_USE_DRAFT.md`.
- [ ] Document a public content correction process.
- [x] Define content correction review workflow and add a structured GitHub issue template; a public in-app reporting channel remains future work.
- [x] Add an in-app About & Sources screen with corpus provenance, rights context, and a direct content-correction report link.
- [x] Add a local reading history screen grouped by day, with direct links back to previously read verses.
- [x] Show per-chapter reading progress based on unique verses read, refreshed when the chapter browser opens.
- [x] Add a local reading insights screen with unique verse totals, chapter completion, reading days and current/best streaks.
- [x] Show explored verses inside each chapter and resume at its first unread verse.
- [x] Add a 28-day local reading activity calendar to the insights screen.
- [x] Make calendar days open the corresponding date-filtered reading history.
- [x] Add a one-tap home-screen action to resume the last-read verse.
- [x] Add an explicit local reading-history reset that preserves bookmarks and preferences.
- [ ] Analytics and crash monitoring with consent/privacy review.
- [x] Add GitHub Actions checks for mobile tests, TypeScript and Android export; add EAS internal APK and production AAB profiles.
- [ ] Verify internal/production EAS builds with the project owner account and credentials.
- [ ] Run the physical-device release QA checklist in `docs/ANDROID_QA_CHECKLIST.md` on representative Android devices and poor networks.
- [ ] Play Store listing, screenshots and closed testing.

## Phase 5 — Post-MVP
- [ ] AI question answering with retrieval, citations, safety and evaluation.
- [ ] Additional Indian languages and audio.
- [ ] Quizzes, guided journeys and other scriptures.

## Definition of done
- TypeScript check and lint pass.
- Relevant unit/component tests pass.
- Loading, error, empty and offline states are handled.
- Accessibility labels and dynamic text are considered.
- No secrets or unlicensed assets committed.
- Documentation/status updated with known limitations.