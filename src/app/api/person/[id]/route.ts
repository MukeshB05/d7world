import { NextRequest, NextResponse } from 'next/server';
import { TMDB_API_KEY as API_KEY, TMDB_BASE_URL as BASE_URL } from '@/lib/env';


export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const personId = params.id;

  if (!/^\d+$/.test(personId)) {
    return NextResponse.json({ error: 'Invalid person id' }, { status: 400 });
  }

  try {
    const response = await fetch(
      `${BASE_URL}/person/${personId}?api_key=${API_KEY}&append_to_response=combined_credits,images`
    );

    if (!response.ok) {
      throw new Error('TMDB API Error');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch person' }, { status: 500 });
  }
}

export const runtime = 'edge';
