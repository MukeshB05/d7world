import { discoverMovies, discoverTVShows } from '@/lib/tmdb';
import type { Movie, TVShow } from '@/types/tmdb';
import type {
  FeedLanguageCode,
  MovieFeedId,
  TVFeedId,
} from '@/lib/language-feed-config';

// Indian region + time zone: release dates and air dates are evaluated for India.
const REGION = 'IN';
const TIMEZONE = 'Asia/Kolkata';

// TMDB release types: 1 Premiere, 2 Theatrical (limited), 3 Theatrical, 4 Digital,
// 5 Physical, 6 TV. A "|" means OR.

/** Today's date (YYYY-MM-DD) in India, shifted by `offsetDays`. */
function istDate(offsetDays = 0): string {
  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
  const ms = Date.now() + IST_OFFSET_MS + offsetDays * 24 * 60 * 60 * 1000;
  return new Date(ms).toISOString().slice(0, 10);
}

export async function getLanguageMovies(
  lang: FeedLanguageCode,
  feed: MovieFeedId,
  page = 1
): Promise<Movie[]> {
  const base: Record<string, string> = {
    with_original_language: lang,
    region: REGION,
  };

  let params: Record<string, string>;

  switch (feed) {
    case 'now-playing':
      params = {
        ...base,
        with_release_type: '2|3',
        'release_date.gte': istDate(-45),
        'release_date.lte': istDate(0),
        sort_by: 'popularity.desc',
      };
      break;
    case 'theatrical':
      params = {
        ...base,
        with_release_type: '2|3',
        'release_date.gte': istDate(-120),
        'release_date.lte': istDate(90),
        sort_by: 'popularity.desc',
      };
      break;
    case 'premiere':
      params = {
        ...base,
        with_release_type: '1',
        'release_date.gte': istDate(-180),
        'release_date.lte': istDate(90),
        sort_by: 'popularity.desc',
      };
      break;
    case 'digital':
      params = {
        ...base,
        with_release_type: '4',
        'release_date.gte': istDate(-90),
        'release_date.lte': istDate(0),
        sort_by: 'primary_release_date.desc',
      };
      break;
    case 'all':
    default:
      params = {
        ...base,
        with_release_type: '1|2|3|4',
        'release_date.gte': istDate(-60),
        'release_date.lte': istDate(30),
        sort_by: 'popularity.desc',
      };
      break;
  }

  const res = await discoverMovies(params, page);
  return (res?.results || []).filter((m) => m.poster_path);
}

export async function getLanguageSeries(
  lang: FeedLanguageCode,
  feed: TVFeedId,
  page = 1
): Promise<TVShow[]> {
  const base: Record<string, string> = {
    with_original_language: lang,
    timezone: TIMEZONE,
  };

  let params: Record<string, string>;

  switch (feed) {
    case 'airing-today':
      params = {
        ...base,
        'air_date.gte': istDate(0),
        'air_date.lte': istDate(0),
        sort_by: 'popularity.desc',
      };
      break;
    case 'on-tv':
      params = {
        ...base,
        'air_date.gte': istDate(0),
        'air_date.lte': istDate(7),
        sort_by: 'popularity.desc',
      };
      break;
    case 'upcoming':
      params = {
        ...base,
        'first_air_date.gte': istDate(1),
        'first_air_date.lte': istDate(180),
        sort_by: 'first_air_date.asc',
      };
      break;
    case 'popular':
    default:
      params = {
        ...base,
        sort_by: 'popularity.desc',
        'vote_count.gte': '3',
      };
      break;
  }

  const res = await discoverTVShows(params, page);
  return (res?.results || []).filter((s) => s.poster_path);
}
