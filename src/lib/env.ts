// Central place for TMDB configuration. The key comes from the environment
// (TMDB_API_KEY) and must never be committed to the repository.
export const TMDB_API_KEY = process.env.TMDB_API_KEY || '';
export const TMDB_BASE_URL =
  process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3';

if (!TMDB_API_KEY && process.env.NODE_ENV !== 'production') {
  console.warn(
    '[d7world] TMDB_API_KEY is not set. Copy .env.example to .env.local and add your key.'
  );
}
