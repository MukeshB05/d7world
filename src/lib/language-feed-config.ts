// Pure configuration (no server code) so it can be shared by the server,
// the API route and the client component.

export const FEED_LANGUAGES = [
  { code: 'ta', name: 'Tamil' },
  { code: 'ml', name: 'Malayalam' },
  { code: 'te', name: 'Telugu' },
  { code: 'kn', name: 'Kannada' },
  { code: 'hi', name: 'Hindi' },
] as const;

export type FeedLanguageCode = (typeof FEED_LANGUAGES)[number]['code'];

export const MOVIE_FEEDS = [
  { id: 'now-playing', label: 'Now Playing' },
  { id: 'theatrical', label: 'Theatrical' },
  { id: 'premiere', label: 'Premiere' },
  { id: 'digital', label: 'Digital' },
  { id: 'all', label: 'All Releases' },
] as const;

export const TV_FEEDS = [
  { id: 'airing-today', label: 'Airing Today' },
  { id: 'on-tv', label: 'On TV' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'popular', label: 'Popular' },
] as const;

export type MovieFeedId = (typeof MOVIE_FEEDS)[number]['id'];
export type TVFeedId = (typeof TV_FEEDS)[number]['id'];

export function isFeedLanguage(code: string): code is FeedLanguageCode {
  return FEED_LANGUAGES.some((l) => l.code === code);
}
export function isMovieFeed(id: string): id is MovieFeedId {
  return MOVIE_FEEDS.some((f) => f.id === id);
}
export function isTVFeed(id: string): id is TVFeedId {
  return TV_FEEDS.some((f) => f.id === id);
}
