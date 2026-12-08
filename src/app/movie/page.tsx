import { Suspense } from 'react';
import { Metadata } from 'next';
import {
  HeroCarousel,
  HeroSkeleton,
  MediaRow,
  MediaRowSkeleton,
  StudioRow,
  MovieTop10Carousel,
  Top10Skeleton,
  ContinueWatching,
} from '@/components/ui';
import {
  getTrending,
  getPopularMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
  discoverMovies,
  MOVIE_STUDIOS,
} from '@/lib/tmdb';

export const metadata: Metadata = {
  title: 'Movies',
};

export const dynamic = 'force-dynamic';

const asMovies = <T extends object>(items: T[] = []) =>
  items.map((item) => ({ ...item, media_type: 'movie' as const }));

async function HeroSection() {
  const trending = await getTrending('movie', 'day');
  return (
    <HeroCarousel
      items={(trending.results || []).slice(0, 5).map((item) => ({
        ...item,
        title: 'title' in item ? item.title : undefined,
        name: 'name' in item ? item.name : undefined,
        media_type: 'movie' as const,
      }))}
    />
  );
}

async function PopularSection() {
  const res = await getPopularMovies();
  return <MediaRow title="Popular Movies" items={asMovies(res.results)} />;
}

async function NowPlayingSection() {
  const res = await getNowPlayingMovies();
  return <MediaRow title="Now Playing" items={asMovies(res.results)} />;
}

async function UpcomingSection() {
  const res = await getUpcomingMovies();
  return <MediaRow title="Coming Soon" items={asMovies(res.results)} />;
}

async function TopRatedSection() {
  const res = await getTopRatedMovies();
  return <MediaRow title="Top Rated Movies" items={asMovies(res.results)} />;
}

async function GenreSection({ title, genre }: { title: string; genre: string }) {
  const res = await discoverMovies({ with_genres: genre });
  return <MediaRow title={title} items={asMovies(res.results)} href={`/genre/${genre}`} />;
}

export default function MoviesPage() {
  return (
    <div className="min-h-screen bg-black">
      <Suspense fallback={<HeroSkeleton />}>
        <HeroSection />
      </Suspense>

      <ContinueWatching />

      <div className="relative z-10 space-y-8 pt-8 pb-16">
        <Suspense fallback={<Top10Skeleton />}>
          <MovieTop10Carousel />
        </Suspense>

        <Suspense fallback={<MediaRowSkeleton />}>
          <NowPlayingSection />
        </Suspense>

        <StudioRow title="Movie Studios" studios={MOVIE_STUDIOS} type="movie" />

        <Suspense fallback={<MediaRowSkeleton />}>
          <PopularSection />
        </Suspense>

        <Suspense fallback={<MediaRowSkeleton />}>
          <UpcomingSection />
        </Suspense>

        <Suspense fallback={<MediaRowSkeleton />}>
          <TopRatedSection />
        </Suspense>

        <Suspense fallback={<MediaRowSkeleton />}>
          <GenreSection title="Action & Adventure" genre="28" />
        </Suspense>

        <Suspense fallback={<MediaRowSkeleton />}>
          <GenreSection title="Comedy" genre="35" />
        </Suspense>

        <Suspense fallback={<MediaRowSkeleton />}>
          <GenreSection title="Drama" genre="18" />
        </Suspense>
      </div>
    </div>
  );
}

export const runtime = 'edge';
