import { NextResponse } from 'next/server';
import { getApiKey, getBaseUrl } from '@/lib/env';


export async function GET() {
  try {
    const response = await fetch(
      `${getBaseUrl()}/trending/movie/day?api_key=${getApiKey()}`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch trending movies');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trending movies' },
      { status: 500 }
    );
  }
}

export const runtime = 'edge';
