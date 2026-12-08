import { NextRequest, NextResponse } from 'next/server';
import { getLanguageMovies, getLanguageSeries } from '@/lib/language-feeds';
import {
  isFeedLanguage,
  isMovieFeed,
  isTVFeed,
} from '@/lib/language-feed-config';

// GET /api/language-feed?kind=movie|tv&lang=ta&feed=now-playing
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const kind = searchParams.get('kind') || '';
  const lang = searchParams.get('lang') || '';
  const feed = searchParams.get('feed') || '';

  if (!isFeedLanguage(lang)) {
    return NextResponse.json({ error: 'Invalid language' }, { status: 400 });
  }

  try {
    let results;
    if (kind === 'movie' && isMovieFeed(feed)) {
      results = (await getLanguageMovies(lang, feed)).map((m) => ({
        ...m,
        media_type: 'movie' as const,
      }));
    } else if (kind === 'tv' && isTVFeed(feed)) {
      results = (await getLanguageSeries(lang, feed)).map((s) => ({
        ...s,
        media_type: 'tv' as const,
      }));
    } else {
      return NextResponse.json({ error: 'Invalid kind or feed' }, { status: 400 });
    }

    return NextResponse.json(
      { results },
      { headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600' } }
    );
  } catch (error) {
    console.error('language-feed error:', error);
    return NextResponse.json({ results: [] }, { status: 500 });
  }
}

export const runtime = 'edge';
