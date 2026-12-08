// TMDB configuration. Values are read lazily (at call time, not at import time)
// because on Cloudflare Pages / Workers the environment variables are only
// available while a request is being handled.
export function getApiKey(): string {
  const key = process.env.TMDB_API_KEY || '';
  if (!key) {
    console.error(
      '[d7world] TMDB_API_KEY is not set. Add it in your host environment variables and redeploy.'
    );
  }
  return key;
}

export function getBaseUrl(): string {
  return process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3';
}
