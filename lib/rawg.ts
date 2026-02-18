// lib/rawg.ts
const API_KEY = process.env.NEXT_PUBLIC_RAWG_API_KEY!;
const BASE_URL = 'https://api.rawg.io/api';

if (!API_KEY) {
  throw new Error('❌ RAWG API KEY is missing');
}

// ─── Core Types ─────────────────────────────────────────────

export interface Genre {
  id: number;
  name: string;
  slug: string;
}

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  slug: string;
  name: string;
  background_image: string | null;
  rating: number;
  released: string | null;
  genres: Genre[];
  platforms: { platform: Platform }[];
}

export interface GameDetail extends Game {
  description_raw: string;
  website: string;
  developers: { id: number; name: string }[];
  publishers: { id: number; name: string }[];
  esrb_rating: { id: number; name: string } | null;
  playtime: number;
  ratings_count: number;
  metacritic: number | null;
  tags: { id: number; name: string }[];
}

export interface GamesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Game[];
}

// ─── Helpers ────────────────────────────────────────────────

function buildUrl(
  path: string,
  params: Record<string, string | number | undefined>
) {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set('key', API_KEY);

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

async function fetcher<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    next: { revalidate: 60 }, // ✅ cache strategy
  });

  if (!res.ok) {
    throw new Error(`RAWG API Error: ${res.status}`);
  }

  return res.json();
}

// ─── API ────────────────────────────────────────────────────

export const RAWG = {
  games: (params: {
    genres?: string;
    platforms?: string;
    ordering?: string;
    page?: number;
    page_size?: number;
  }) =>
    fetcher<GamesResponse>(
      buildUrl('/games', {
        page_size: 20,
        ordering: '-rating',
        ...params,
      })
    ),

  game: (slug: string) =>
    fetcher<GameDetail>(buildUrl(`/games/${slug}`, {})),

  genres: () =>
    fetcher<{ results: Genre[] }>(
      buildUrl('/genres', { page_size: 40 })
    ).then((r) => r.results),

  platforms: () =>
    fetcher<{ results: Platform[] }>(
      buildUrl('/platforms/lists/parents', {})
    ).then((r) => r.results),
};
