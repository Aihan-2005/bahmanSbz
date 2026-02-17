// /**
//  * lib/rawg.ts
//  * RAWG Video Games API helper functions
//  * Docs: https://api.rawg.io/docs/
//  */

// const API_KEY = process.env.NEXT_PUBLIC_RAWG_API_KEY;
// const BASE_URL = 'https://api.rawg.io/api';

// // ─── Types ────────────────────────────────────────────────────────────────────

// export interface Game {
//   id: number;
//   slug: string;
//   name: string;
//   released: string;
//   background_image: string | null;
//   rating: number;
//   ratings_count: number;
//   genres: { id: number; name: string; slug: string }[];
//   platforms: { platform: { id: number; name: string; slug: string } }[];
//   short_screenshots: { id: number; image: string }[];
// }

// export interface GameDetail extends Game {
//   description_raw: string;
//   description: string;
//   website: string;
//   metacritic: number | null;
//   developers: { id: number; name: string }[];
//   publishers: { id: number; name: string }[];
//   tags: { id: number; name: string; slug: string }[];
// }

// export interface Genre {
//   id: number;
//   name: string;
//   slug: string;
//   games_count: number;
//   image_background: string;
// }

// export interface Platform {
//   id: number;
//   name: string;
//   slug: string;
// }

// export interface GamesResponse {
//   count: number;
//   next: string | null;
//   previous: string | null;
//   results: Game[];
// }

// export interface GamesParams {
//   genres?: string;
//   platforms?: string;
//   page_size?: number;
//   page?: number;
//   search?: string;
//   ordering?: string;
// }

// // ─── Helper ───────────────────────────────────────────────────────────────────

// /**
//  * Build URLSearchParams safely – all values are converted to strings
//  * so numbers won't cause "invalid value" errors in URLSearchParams.
//  */
// function buildQuery(params: Record<string, unknown>): URLSearchParams {
//   const cleaned: Record<string, string> = {};
//   for (const [k, v] of Object.entries(params)) {
//     if (v !== undefined && v !== null && v !== '') {
//       cleaned[k] = String(v);
//     }
//   }
//   return new URLSearchParams(cleaned);
// }

// // ─── API calls ────────────────────────────────────────────────────────────────

// /** Fetch paginated list of games with optional filters */
// export async function fetchGames(params: GamesParams = {}): Promise<GamesResponse> {
//   const query = buildQuery({ key: API_KEY!, ...params });
//   const res = await fetch(`${BASE_URL}/games?${query}`);
//   if (!res.ok) throw new Error(`Failed to fetch games: ${res.statusText}`);
//   return res.json() as Promise<GamesResponse>;
// }

// /** Fetch full details for a single game by its slug */
// export async function fetchGame(slug: string): Promise<GameDetail> {
//   const res = await fetch(`${BASE_URL}/games/${slug}?key=${API_KEY}`);
//   if (!res.ok) throw new Error(`Failed to fetch game "${slug}": ${res.statusText}`);
//   return res.json() as Promise<GameDetail>;
// }

// /** Fetch available genres for filter dropdown */
// export async function fetchGenres(): Promise<Genre[]> {
//   const query = buildQuery({ key: API_KEY!, page_size: 40 });
//   const res = await fetch(`${BASE_URL}/genres?${query}`);
//   if (!res.ok) throw new Error('Failed to fetch genres');
//   const data: { results: Genre[] } = await res.json();
//   return data.results;
// }

// /** Fetch parent platforms (PC, PlayStation, Xbox…) for filter dropdown */
// export async function fetchPlatforms(): Promise<Platform[]> {
//   const query = buildQuery({ key: API_KEY! });
//   const res = await fetch(`${BASE_URL}/platforms/lists/parents?${query}`);
//   if (!res.ok) throw new Error('Failed to fetch platforms');
//   const data: { results: Platform[] } = await res.json();
//   return data.results;
// }
/////



const API_KEY = process.env.NEXT_PUBLIC_RAWG_API_KEY;
const BASE_URL = 'https://api.rawg.io/api';

if (!API_KEY) {
  console.warn('⚠️  NEXT_PUBLIC_RAWG_API_KEY is not set in .env.local');
}

// ─── Types ────────────────────────────────────────────────────────────────────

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
  name: string;
  slug: string;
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
  tags: { id: number; name: string; slug: string }[];
}

export interface GamesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Game[];
}

export interface FetchGamesParams {
  genres?: string;
  platforms?: string;
  search?: string;
  page_size?: number;
  page?: number;
  ordering?: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function buildUrl(path: string, params: Record<string, string | number | undefined>) {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set('key', API_KEY!);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== '') url.searchParams.set(k, String(v));
  });
  return url.toString();
}

// ─── API Functions ────────────────────────────────────────────────────────────

export async function fetchGames(params: FetchGamesParams = {}): Promise<GamesResponse> {
  const url = buildUrl('/games', {
    genres: params.genres,
    platforms: params.platforms,
    search: params.search,
    page_size: params.page_size ?? 12,
    page: params.page ?? 1,
    ordering: params.ordering ?? '-rating',
  });

  const res = await fetch(url);
  if (!res.ok) throw new Error(`RAWG fetchGames failed: ${res.status}`);
  return res.json();
}

export async function fetchGameBySlug(slug: string): Promise<GameDetail> {
  const url = buildUrl(`/games/${slug}`, {});
  const res = await fetch(url);
  if (!res.ok) throw new Error(`RAWG fetchGameBySlug failed: ${res.status}`);
  return res.json();
}

export async function fetchGenres(): Promise<Genre[]> {
  const url = buildUrl('/genres', { page_size: 40 });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`RAWG fetchGenres failed: ${res.status}`);
  const data = await res.json();
  return data.results;
}

export async function fetchPlatforms(): Promise<Platform[]> {
  const url = buildUrl('/platforms/lists/parents', { page_size: 20 });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`RAWG fetchPlatforms failed: ${res.status}`);
  const data = await res.json();
  return data.results;
}
