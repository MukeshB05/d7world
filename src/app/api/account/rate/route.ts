import { NextResponse } from 'next/server';
import { rateMovie, rateTVShow, deleteMovieRating, deleteTVRating } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { mediaType, mediaId, rating, sessionId } = await request.json();

    if (!mediaType || !mediaId || !sessionId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (mediaType !== 'movie' && mediaType !== 'tv') {
      return NextResponse.json({ error: 'Invalid media type' }, { status: 400 });
    }

    const id = Number(mediaId);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: 'Invalid media id' }, { status: 400 });
    }

    let success = false;

    if (rating === null || rating === 0) {
      success =
        mediaType === 'movie'
          ? await deleteMovieRating(id, sessionId)
          : await deleteTVRating(id, sessionId);
    } else {
      const value = Number(rating);
      // TMDB accepts 0.5 - 10 in 0.5 steps
      if (!Number.isFinite(value) || value < 0.5 || value > 10 || (value * 2) % 1 !== 0) {
        return NextResponse.json({ error: 'Rating must be 0.5 - 10' }, { status: 400 });
      }
      success =
        mediaType === 'movie'
          ? await rateMovie(id, value, sessionId)
          : await rateTVShow(id, value, sessionId);
    }

    return NextResponse.json({ success });
  } catch (error) {
    console.error('Rate error:', error);
    return NextResponse.json(
      { error: 'Failed to rate' },
      { status: 500 }
    );
  }
}

export const runtime = 'edge';
