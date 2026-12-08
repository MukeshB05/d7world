'use client';

import '@/styles/christmas-festive.css';
import { MediaRow } from './MediaRow';
import type { Movie } from '@/types/tmdb';

interface ChristmasFestiveSectionProps {
  initialMovies?: Movie[];
  totalCount?: number;
}

// Replacement for a component that was missing from the project.
// Shows a row of holiday movies; renders nothing when there is no data.
export function ChristmasFestiveSection({
  initialMovies = [],
}: ChristmasFestiveSectionProps) {
  if (!initialMovies.length) return null;

  return (
    <MediaRow
      title="Festive Favourites"
      items={initialMovies.map((movie) => ({
        ...movie,
        media_type: 'movie' as const,
      }))}
    />
  );
}
