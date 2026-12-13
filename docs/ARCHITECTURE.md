# Architecture — Gita Reels

**Status:** Initial architecture baseline  
**Client:** Expo + React Native + TypeScript  
**Backend direction:** Supabase (Postgres, Auth, Storage, Edge Functions); optional FastAPI AI service later

## 1. System overview

```text
Expo React Native app
  ├─ UI: Feed / Explore / Daily / Saved / Profile
  ├─ Feature modules and typed repositories
  ├─ TanStack Query (remote/cache state)
  ├─ Zustand (small client-only UI state)
  ├─ Bundled Gita corpus (offline scripture source)
  ├─ Expo SQLite (offline progress/cache)
  └─ Expo native modules (image, audio, notifications, haptics)
             │ HTTPS
             ▼
Supabase
  ├─ Auth (optional for reading; required for cross-device sync)
  ├─ PostgreSQL + Row Level Security
  ├─ Storage (artwork/audio)
  └─ Edge Functions (trusted operations, share metadata, scheduled jobs)

Future AI service: FastAPI → retrieval over approved scripture/commentary corpus → LLM
```

## 2. Architectural decisions

- Start with a modular monolith/mobile client, not microservices.
- Reading must work without account creation. Persist anonymous progress locally; sync after sign-in.
- The canonical 700-verse Gita corpus is bundled locally for instant offline reading. Supabase handles user data and future content updates; keep both behind repositories.
- Use a normalized scripture model; do not hardcode Gita-only columns or identifiers.
- Use a virtualized list with a small render window and bounded prefetch. Never load all 700 artworks at once.
- Use static optimized artwork with subtle motion; do not create 700 video files for MVP.
- Separate original text, translation, transliteration, commentary and practical application.
- Never expose service-role keys in the mobile app. Use public anon/publishable client key with RLS.

## 3. Mobile stack

| Concern | Choice | Notes |
|---|---|---|
| Framework | React Native + Expo | Android first, shared iOS codebase |
| Language | TypeScript | Strict mode |
| Navigation | Expo Router | File-based routes |
| Animation | Reanimated | Subtle card/action transitions |
| Gestures | React Native Gesture Handler | Paging/double tap where appropriate |
| Feed list | FlashList (evaluate SDK compatibility) | Profile on target devices; FlatList fallback |
| Images | Expo Image | Caching and placeholders |
| Audio | Expo Audio | Playback lifecycle and interruption handling |
| Remote state | TanStack Query | Query caching/retries |
| Client state | Zustand | UI preferences/session state only |
| Local persistence | Expo SQLite | Offline verses and progress queue |
| Backend | Supabase | Postgres/Auth/Storage/Functions |
| Monitoring | Sentry (planned) | Crash and performance monitoring |
| Analytics | PostHog (planned) | Privacy-conscious event tracking |

Use React Native StyleSheet initially; add NativeWind only if it improves consistency without complicating native configuration.

## 4. Repository layout

```text
reels/
├── app/                    # Expo React Native application
│   ├── app/                # Expo Router routes/layouts
│   ├── src/
│   │   ├── components/     # Shared UI
│   │   ├── features/       # feed, scriptures, saved, progress, audio, daily
│   │   ├── hooks/
│   │   ├── services/       # Supabase and external adapters
│   │   ├── repositories/   # Data access boundary
│   │   ├── data/gita/      # Versioned, attributed scripture corpus
│   │   ├── store/          # Zustand stores
│   │   ├── db/             # SQLite schema/cache
│   │   ├── theme/
│   │   ├── types/
│   │   └── utils/
│   ├── assets/
│   └── package.json
├── web/                    # Next.js web experience (initialized; scope TBD)
├── supabase/               # Postgres migrations, seed scripts and Edge Functions
├── content/                # reviewed import manifests; no unlicensed media
└── docs/
```

## 5. Data flow

1. Route asks a feature hook for a page of verse IDs/data.
2. Gita repository reads canonical scripture from the bundled corpus; user state is persisted locally and synced to Supabase when available.
3. TanStack Query owns remote request lifecycle and cache invalidation.
4. Feed prefetches a bounded number of next verses and artwork variants.
5. Like/bookmark writes optimistically to local state; queued sync is retried online.
6. Reading position is saved locally immediately and synced when authenticated.
7. Scripture text remains available offline; Supabase is not required to fetch the 700 MVP verses.

## 6. Feed performance policy

- Use vertical paging and stable verse IDs as list keys.
- Keep only current and adjacent cards mounted where feasible.
- Preload a small next-page window; cancel stale requests when feed mode changes.
- Request thumbnail artwork in feed and larger artwork on detail/share.
- Avoid expensive blur, large shadows and continuously running animations on every card.
- Pause audio on swipe, route blur, app background and audio interruption.
- Test memory, dropped frames and cold start on low-end Android hardware.

## 7. Security and privacy

- Enable RLS on all user-owned tables; policies bind rows to `auth.uid()`.
- Public scripture content is read-only to app clients; content publishing uses trusted admin workflow.
- Store no secrets in app config or source control. Use environment variables and EAS secrets for build-time configuration.
- Collect minimum analytics; provide privacy policy and account/data deletion flow before public release.
- AI endpoint (future) must rate-limit, validate input, log safe metadata and return source references.

## 8. Backend decision: do we need a separate API?

Not for the MVP. Supabase is the backend: Postgres handles structured scripture/user data, Auth handles identity, Storage serves media, and Edge Functions handle trusted server-side operations. The app talks to Supabase through typed repositories and RLS.

Do not create an empty custom `api/` server just to proxy Supabase. Introduce `api/` (FastAPI is a good fit) only when we need substantial server-side capabilities such as a retrieval-augmented AI assistant, long-running jobs, complex integrations, or a domain API that is not appropriate for Edge Functions. Keep service-role credentials server-side only.

The `web/` folder now hosts an initialized Next.js site/reader/admin experience (Next.js 16, React 19, TypeScript, Tailwind CSS 4, App Router under `web/src/app/`); its exact product scope is still to be decided.

## 9. Environments and delivery

- Local development: Expo development server and Supabase local/cloud dev project.
- Preview: EAS internal distribution.
- Production: EAS Build + Google Play; iOS App Store when ready.
- Keep separate development/staging/production Supabase projects and credentials.
- CI should run lint, typecheck and tests; release builds should be reproducible.

## 10. ADRs

### ADR-001: React Native + Expo
Accepted. It matches existing React/TypeScript skills and supports a shared Android/iOS codebase. Revisit only if profiling reveals a native capability/performance blocker.

### ADR-002: Supabase-first backend
Proposed. It provides Postgres, auth, storage and RLS without operating a custom API for basic CRUD. Keep repository boundaries to avoid vendor lock-in.

### ADR-003: Image-first verse cards
Accepted for MVP. Optimized artwork plus subtle motion/audio is cheaper and more accessible than rendering each verse as a video.

### ADR-004: Supabase instead of a custom API for MVP
Accepted. Avoid a separately deployed API until a concrete server-side requirement justifies it.