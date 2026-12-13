# Product Requirements Document — Gita Reels

**Status:** Draft / MVP scope  
**Product:** Gita Reels (working name)  
**Platforms:** Android first, iOS next  
**Primary audience:** Indian users discovering or studying the Bhagavad Gita

## 1. Product vision

Make the teachings of the Bhagavad Gita approachable through a calm, swipe-first experience: one shloka at a time, with trustworthy translations, clear explanations, audio, and practical reflection.

**Positioning:** Ancient wisdom. Modern life. One shloka at a time.

This is a scripture learning and discovery product, not an engagement-maximizing social network. Avoid manipulative streak pressure, sensational interpretations, and noisy ads.

## 2. Problem

Many people are interested in the Gita but find traditional long-form reading difficult to start, navigate, or relate to everyday situations. Short-form feeds are familiar, but often lack source context and depth. Gita Reels combines low-friction discovery with a path to the complete verse and its context.

## 3. Goals and non-goals

### MVP goals
- Present all 18 chapters and 700 verses in canonical chapter/verse order.
- Provide a smooth, paginated vertical verse feed.
- Show Sanskrit (Devanagari), transliteration, Hindi and English meaning where licensed content is available.
- Provide a verse detail view with word meanings, explanation, source attribution and practical reflection.
- Support likes/bookmarks, reading progress, daily verse, audio playback and share cards.
- Work acceptably on budget Android devices and intermittent networks.

### Non-goals for MVP
- User-generated public social feed or comments.
- Multiple scriptures beyond the Gita.
- AI spiritual advisor / “Ask Krishna”. This is a later, carefully grounded feature.
- Video production for every verse; use optimized artwork and optional audio first.
- Payments, subscriptions and advertising.

## 4. Target users and primary jobs

1. Young adults: discover a short teaching and understand its relevance.
2. Students and readers: study chapters sequentially and track progress.
3. Working adults: find teachings by themes such as focus, duty, fear, anger and attachment.
4. Devotional readers: listen to Sanskrit recitation and revisit saved verses.

## 5. MVP user journeys

### First launch
1. User opens app without mandatory sign-up.
2. Selects preferred reading language (Hindi / English) and optional reminder time.
3. Lands on the verse feed with a brief interaction hint.

### Discover a verse
1. Swipe vertically to move between verse cards.
2. Card displays shloka, chapter/verse reference, concise meaning and actions.
3. Double-tap toggles like; bookmark is an explicit action.
4. Open detail to read transliteration, word meanings, full explanation and sources.

### Study sequentially
1. Explore → Bhagavad Gita → chapter.
2. Open a verse and move to adjacent verses or resume last position.
3. Progress is stored locally and synced when signed in / online.

### Daily wisdom and sharing
1. Daily screen presents an editorially selected verse.
2. User can read, listen, reflect, bookmark and create a share card.

## 6. Functional requirements

### P0 — MVP
- Feed: vertical paging, previous/next navigation, initial load and incremental prefetch.
- Content: canonical verse numbering, Sanskrit, transliteration, Hindi and English fields, source and license metadata.
- Verse detail: word-by-word meanings, translations, explanation, context and attribution.
- Library: liked and bookmarked verses; remove bookmark; empty states.
- Progress: last position and chapter completion state.
- Audio: play/pause, seek where supported, stop on navigation, accessible controls.
- Sharing: generate a branded image card with verse reference and attribution.
- Explore: 18 chapters, chapter descriptions, verse list and topic collections.
- Settings: language, text size, reminder preference, privacy and attribution/about.
- Offline: cache content and recently viewed artwork; communicate unavailable content clearly.

### P1 — after MVP
- Daily reminders and home-screen widget.
- Streaks and gentle reading goals (opt-in, no shame-based messaging).
- Quizzes and guided 7/21-day journeys.
- Additional Indian languages.
- AI question answering grounded in approved verse/commentary sources, with citations and clear AI labeling.

### Future
- Other scriptures, kids mode, guided meditation, community features, premium audio.

## 7. Content principles

- Preserve original Sanskrit and canonical chapter/verse identifiers.
- Store translation, transliteration, commentary and audio as separate attributed assets.
- Verify licenses and permissions before importing or distributing translations, commentaries, images or recordings. Public-domain status of the ancient source text does not make every modern translation free to reuse.
- Do not fabricate verse text, citations, or claim an interpretation is the only authoritative one.
- Clearly distinguish literal translation, commentary, editorial application and AI-generated material.
- Support multiple commentary traditions without silently merging them.

## 8. UX and accessibility requirements

- Calm premium devotional visual language; avoid clutter and intrusive advertising.
- Readable Devanagari font, adjustable text size, strong contrast and dynamic type support.
- Screen-reader labels for actions; don't rely on color or double-tap alone.
- Respect reduced-motion settings; keep animations subtle.
- Audio and feed controls must be operable without gestures alone.
- Localize dates, numerals and notification copy.

## 9. Success metrics

- Activation: users who view a verse detail or save a verse in first session.
- Learning: chapter/verse completion and return-to-reading rate.
- Quality: feed frame stability, crash-free sessions, audio error rate and content correction reports.
- Retention: D1/D7 return, interpreted alongside opt-in reminder usage.
- Sharing: share-card creation and successful share intents.

Do not optimize solely for session length or swipe count; meaningful reading and comprehension matter more.

## 10. Risks and mitigations

- Content accuracy/licensing: maintain source registry, review workflow and takedown/correction path.
- Low-end device performance: virtualized list, small image variants, prefetch limits and profiling.
- AI misinformation: defer AI until retrieval, citation and evaluation safeguards exist.
- Religious sensitivity: neutral respectful language, transparent editorial policy and feedback channel.
- Network variability: local cache, retry strategy and offline states.

## 11. MVP acceptance criteria

- A user can browse all seeded verses in order without duplicate or missing verse identifiers.
- Feed transitions remain responsive on a representative low-end Android test device.
- Like/bookmark state survives app restart.
- Detail view displays language, reference and attribution accurately.
- Audio stops when leaving the verse or backgrounding according to playback policy.
- Share card contains correct verse text and reference.
- Core reading works without authentication; account sync can be added without blocking reading.