# Deploying Dreamly7

Environment variables (both hosts): `TMDB_API_KEY`, optional `TMDB_BASE_URL`.

## Vercel
- Framework: Next.js, build command `next build`, no other settings.

## Cloudflare Pages
- Build command: `npx @cloudflare/next-on-pages`
- Build output directory: `.vercel/output/static`
- Environment variable `NODE_VERSION` = `20`
- Settings > Compatibility flags: `nodejs_compat` (also set in wrangler.toml)
- Every API route and server page exports `runtime = 'edge'`; keep that on any new route or dynamic page.
## Important: TMDB_API_KEY on Cloudflare Pages
Symptom: section titles show but every row is empty (or "No ... found").

1. Open `https://YOUR-SITE.pages.dev/api/health` - it says if the key is visible
   to the running app (`keyPresent`) and if TMDB accepts it (`tmdbOk`).
2. This project has a `wrangler.toml`. With that file, Cloudflare Pages ignores
   plain environment variables typed in the dashboard. Use one of:
   - Secret (recommended):  `npx wrangler pages secret put TMDB_API_KEY --project-name d7world`
     (run once for production, add `--env preview` style secrets for previews if needed)
   - Or uncomment `[vars]` in `wrangler.toml` and put the key there.
   - Or delete `wrangler.toml` and instead set, in the dashboard: build output directory
     `.vercel/output/static`, compatibility flag `nodejs_compat`, and the variable
     `TMDB_API_KEY` for BOTH Production and Preview.
3. Trigger a new deployment. Preview URLs (like `abcd7537.d7world.pages.dev`) use
   the Preview settings, not Production.
