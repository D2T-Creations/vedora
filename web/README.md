# Vedora Web

Public web reading experience for the Bhagavad Gita — the web counterpart of the Vedora mobile app (`../app/`). Same bundled corpus (700 verses, 18 chapters, Hansi Gita Bhawan Trust), same dark devotional theme. Reading needs no account; saved verses, progress, streaks and preferences stay in the browser (`localStorage`).

## Stack

- Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript (strict)
- Tailwind CSS v4 (CSS-first theme in `src/app/globals.css`)
- Fonts via `next/font/google`: Inter, Noto Serif Devanagari (Sanskrit), Noto Sans Devanagari (Hindi)

## Requirements

- **Node 22** (e.g. `~/.nvm/versions/node/v22.19.0/bin`). System Node 18 breaks Next.js 16 (`availableParallelism is not a function`).
- npm

## Run

```bash
export PATH="$HOME/.nvm/versions/node/v22.19.0/bin:$PATH"
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL for deploys
npm install
npm run dev                  # http://localhost:3000
```

## Verify

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run start                # production server on :3000
```

## Routes

| Route | What |
|---|---|
| `/` | Vertical snap feed of all 700 verses (resume last-read, streak + daily goal) |
| `/daily` | Deterministic daily verse (request-time date via `connection()` + Suspense) |
| `/chapters`, `/chapters/[chapter]` | Chapter index (18) + verse lists |
| `/verse/[ref]` | Verse detail: Sanskrit, IAST, EN/HI meaning, audio, terms, source, prev/next (SSG, 700) |
| `/verse/[ref]/card` | Branded verse-card studio with PNG download |
| `/topics/[slug]` | Glossary term pages (40 terms) |
| `/saved` | On-device saved verses |
| `/search` | Offline full-corpus search (browser) |
| `/settings` | Language (EN/HI), verse text size, saved-verses export |
| `/about` | Source, attribution and licensing notes |
| `/sitemap.xml`, `/robots.txt` | SEO (764 URLs: static + chapters + verses + topics) |
| `/opengraph-image`, `/verse/[ref]/opengraph-image` | Generated OG cards |

## Environment

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — public origin for canonical/OG/sitemap URLs. Defaults to `http://localhost:3000`; **set the real domain before deploying**.
- `NEXT_PUBLIC_GITA_AUDIO_BASE_URL` — optional https base URL serving `chapter-1.mp3 … chapter-18.mp3`. Leave unset until licensed recordings are approved; the player then renders a disabled state.

## Layout

```text
web/
├── src/
│   ├── app/          # App Router routes, layout, globals.css, sitemap/robots/OG
│   ├── components/   # feed, nav, verse cards, players, panels
│   ├── lib/          # gita corpus repository, reading logic, storage, audio, share
│   └── data/gita/corpus.json   # byte-identical copy of ../app corpus (SHA-256 d95a8a26…)
└── tests/            # Node test runner: corpus integrity + reading/audio logic
```

Outside `web/` nothing is read at runtime. Content rules and attribution: see `../docs/GITA_CONTENT_SOURCE.md` and `/about`.
