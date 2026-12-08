import { NextRequest, NextResponse } from 'next/server';
import { TMDB_API_KEY as API_KEY, TMDB_BASE_URL as BASE_URL } from '@/lib/env';


export async function GET(
  request: NextRequest,
  { params }: { params: { type: string; id: string } }
) {
  const { type, id } = params;

  if ((type !== 'movie' && type !== 'tv') || !/^\d+$/.test(id)) {
    return NextResponse.json({ logo: null }, { status: 400 });
  }

  try {
    const response = await fetch(
      `${BASE_URL}/${type}/${id}/images?api_key=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error('TMDB API Error');
    }

    const data = await response.json();

    const englishLogo = data.logos?.find(
      (logo: { iso_639_1: string }) => logo.iso_639_1 === 'en'
    );
    const anyLogo = data.logos?.[0];
    const logo = englishLogo?.file_path || anyLogo?.file_path || null;

    return NextResponse.json({ logo });
  } catch {
    return NextResponse.json({ logo: null }, { status: 500 });
  }
}

export const runtime = 'edge';
