import { NextResponse } from 'next/server';
import { TMDB_API_KEY as API_KEY, TMDB_BASE_URL as BASE_URL } from '@/lib/env';


export async function GET() {
  try {
    const response = await fetch(
      `${BASE_URL}/trending/tv/day?api_key=${API_KEY}`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch trending TV shows');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching trending TV shows:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trending TV shows' },
      { status: 500 }
    );
  }
}

export const runtime = 'edge';
