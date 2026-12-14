# Vedora landing page

Static Next.js export deployed to Cloudflare Pages. This project is intentionally separate from the Expo app in `../app`.

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Production build

```bash
pnpm install --frozen-lockfile
pnpm build
```

Next.js writes the static site to `out/` (ignored by Git). No Next.js server or Pages Functions are required.

## Cloudflare Pages setup

Create a Pages project from the GitHub repository and use these settings:

| Setting | Value |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) |
| Production branch | `main` |
| Root directory | `landing` |
| Build command | `pnpm build` |
| Build output directory | `out` |
| Node.js | `22.23.4` |

The root directory must be `landing`, not the repository root. This keeps the Expo app out of the Pages build. No environment variables are currently required.

After the first deployment, add the desired custom domain under the Pages project's **Custom domains** settings. Cloudflare will guide the DNS setup.

## Notes

- `next.config.ts` uses `output: "export"` and `images.unoptimized`, which are required for this static hosting setup.
- Avoid adding server-only Next.js features (API routes, middleware, server actions, or runtime-dependent routes) unless the hosting architecture is changed.
- Every production update is deployed from the configured Git branch after the commit is pushed.
