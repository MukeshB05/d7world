'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MediaRow, MediaRowSkeleton } from './MediaRow';
import { cn } from '@/lib/utils';
import {
  FEED_LANGUAGES,
  MOVIE_FEEDS,
  TV_FEEDS,
  type FeedLanguageCode,
} from '@/lib/language-feed-config';

type FeedItem = {
  id: number;
  title?: string;
  name?: string;
  overview?: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: 'movie' | 'tv';
  genre_ids?: number[];
};

interface LanguageFeedSectionProps {
  kind: 'movie' | 'tv';
  title: string;
  initialLanguage: FeedLanguageCode;
  initialFeed: string;
  initialItems: FeedItem[];
}

export function LanguageFeedSection({
  kind,
  title,
  initialLanguage,
  initialFeed,
  initialItems,
}: LanguageFeedSectionProps) {
  const feeds = kind === 'movie' ? MOVIE_FEEDS : TV_FEEDS;

  const [lang, setLang] = useState<FeedLanguageCode>(initialLanguage);
  const [feed, setFeed] = useState<string>(initialFeed);
  const [items, setItems] = useState<FeedItem[]>(initialItems);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  // Cache results per language+feed so switching tabs back is instant.
  const cache = useRef<Map<string, FeedItem[]>>(
    new Map([[`${initialLanguage}:${initialFeed}`, initialItems]])
  );
  const requestId = useRef(0);

  const load = useCallback(
    async (nextLang: FeedLanguageCode, nextFeed: string) => {
      const key = `${nextLang}:${nextFeed}`;
      const cached = cache.current.get(key);
      if (cached) {
        setItems(cached);
        setFailed(false);
        setLoading(false);
        return;
      }

      const myId = ++requestId.current;
      setLoading(true);
      setFailed(false);
      try {
        const res = await fetch(
          `/api/language-feed?kind=${kind}&lang=${nextLang}&feed=${encodeURIComponent(nextFeed)}`
        );
        if (!res.ok) throw new Error('Request failed');
        const data = await res.json();
        const results: FeedItem[] = data.results || [];
        cache.current.set(key, results);
        // Ignore stale responses if the user already clicked another tab
        if (myId === requestId.current) setItems(results);
      } catch {
        if (myId === requestId.current) {
          setItems([]);
          setFailed(true);
        }
      } finally {
        if (myId === requestId.current) setLoading(false);
      }
    },
    [kind]
  );

  useEffect(() => {
    if (lang === initialLanguage && feed === initialFeed) {
      setItems(initialItems);
      setFailed(false);
      setLoading(false);
      return;
    }
    load(lang, feed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, feed]);

  const langName = FEED_LANGUAGES.find((l) => l.code === lang)?.name ?? '';
  const feedLabel = feeds.find((f) => f.id === feed)?.label ?? '';

  const pill = (active: boolean) =>
    cn(
      'whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs md:text-sm font-medium transition-colors border',
      active
        ? 'bg-primary border-primary text-white'
        : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
    );

  return (
    <section>
      <div className="px-4 md:px-8 lg:px-12 mb-4 space-y-3">
        <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>

        {/* Language tabs */}
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          style={{ scrollbarWidth: 'none' }}
          role="tablist"
          aria-label={`${title} language`}
        >
          {FEED_LANGUAGES.map((l) => (
            <button
              key={l.code}
              role="tab"
              aria-selected={lang === l.code}
              onClick={() => setLang(l.code)}
              className={pill(lang === l.code)}
            >
              {l.name}
            </button>
          ))}
        </div>

        {/* Category tabs */}
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          style={{ scrollbarWidth: 'none' }}
          role="tablist"
          aria-label={`${title} category`}
        >
          {feeds.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={feed === f.id}
              onClick={() => setFeed(f.id)}
              className={cn(
                'whitespace-nowrap px-1 pb-1 text-sm font-medium transition-colors border-b-2',
                feed === f.id
                  ? 'border-primary text-white'
                  : 'border-transparent text-white/50 hover:text-white'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <MediaRowSkeleton />
      ) : items.length > 0 ? (
        <MediaRow
          key={`${lang}:${feed}`}
          title={`${langName} · ${feedLabel}`}
          items={items}
          href={`/language/${lang}`}
        />
      ) : (
        <p className="px-4 md:px-8 lg:px-12 py-8 text-sm text-white/50">
          {failed
            ? 'Could not load this list. Please try again.'
            : `No ${langName} ${kind === 'movie' ? 'movies' : 'series'} found for "${feedLabel}" right now.`}
        </p>
      )}
    </section>
  );
}
