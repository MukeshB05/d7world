# Review notes

## Do this first
- **Rotate the TMDB API key `895a21bd...`.** It was hardcoded in 14 files, so it is in your git history. Create a new key and set `TMDB_API_KEY` in `.env.local` / Vercel / Cloudflare.

## Fixed
- Build-breaking: `OneFlixCompanion`, `AdBlockNoticeModal`, `ChristmasFestiveSection` were imported but did not exist. Added replacements (OneFlixCompanion is a placeholder returning null; restore the original if you have it).
- `/movie` page did not exist, but is linked from the home page, sitemap, and header. Added `src/app/movie/page.tsx`.
- API key moved to `src/lib/env.ts` (reads `TMDB_API_KEY`); `.env.example` was never actually used before.
- Home page was not server-rendered: `SplashProvider` returned nothing until mounted and hid content for 6 s. Splash is now an overlay.
- Movie/TV detail pages never returned 404 (`fetchTMDB` swallows errors, so `notFound()` was unreachable and `title` was undefined).
- `/tv/airing_today` and `/tv/on_the_air` had no fallback, so any TMDB error crashed the home and TV pages.
- Missing `runtime = 'edge'` on 7 server pages (required by DEPLOY.md for Cloudflare Pages).
- Rating removal for TV shows was skipped (TMDB does support it); added `deleteTVRating`. Added rating range / mediaType validation.
- Path-injection guards on trailer, images, person, more-like-this, lists routes (user input went straight into the TMDB URL path).
- Hulu / HBO Max network IDs were swapped (453 / 3186); Lucasfilm duplicated Legendary's ID 923 (now 1).
- OG/Twitter image pointed at non-existent `/api/og/list`; now `/logo.png`.
- Removed the unpinned `disable-devtool@latest` CDN script and the DevTools detector that replaced `document.body` (it fires on docked devtools/zoom and breaks React).
- Inputs are selectable again (`user-select: none` on `*` stops typing in iOS Safari).
- Plyr player ref was not reset on cleanup; trailer error state is reset on param change.
- Manifest declared one 500x500 file as both 192 and 512.

## Please verify (not changed)
- `MOVIE_STUDIOS`: Lionsgate (521) and DC Studios (9993) IDs look wrong against TMDB (I believe Lionsgate is 1632, DC Studios 128064).
- `plyr`, `plyr-react`, `swiper` in package.json appear unused by the app code (Plyr is loaded from a CDN).
- `npm run lint` has no ESLint config and will prompt interactively.
- Session IDs are sent in GET query strings (`/api/account/lists`) and kept in localStorage; consider httpOnly cookies.
- `StreamingSection` + `tmdb.json` + `SERVERS.md` wire in third-party embed servers. See the note in the chat reply.
