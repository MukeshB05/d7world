import { NextResponse } from 'next/server';
import { getApiKey, getBaseUrl } from '@/lib/env';

// Open /api/health on your deployed site to see why TMDB data is empty.
// It never returns the key itself.
export async function GET() {
  const key = getApiKey();
  const result: Record<string, unknown> = {
    keyPresent: key.length > 0,
    keyLength: key.length,
    tmdbStatus: null,
    tmdbOk: false,
  };

  if (key) {
    try {
      const res = await fetch(`${getBaseUrl()}/configuration?api_key=${key}`, {
        cache: 'no-store',
      });
      result.tmdbStatus = res.status;
      result.tmdbOk = res.ok;
    } catch (error) {
      result.error = error instanceof Error ? error.message : 'fetch failed';
    }
  }

  result.hint = !result.keyPresent
    ? 'TMDB_API_KEY is not visible to the running app. See DEPLOY.md (Cloudflare + wrangler.toml).'
    : result.tmdbOk
      ? 'Key works. If rows are still empty, redeploy and hard-refresh.'
      : 'Key is present but TMDB rejected it (401 = wrong/revoked key).';

  return NextResponse.json(result, { headers: { 'Cache-Control': 'no-store' } });
}

export const runtime = 'edge';
