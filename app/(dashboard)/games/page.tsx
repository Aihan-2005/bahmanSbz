'use client';

import { useState, useMemo } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { useDebounce } from 'use-debounce';

import { RAWG, type Game, type Genre, type Platform, type GamesResponse } from '@/lib/rawg';
import { GameCard } from '@/components/GameCard';
import { AdvancedSelect } from '@/components/ui/AdvancedSelect';
import type { SelectOption } from '@/components/ui/AdvancedSelect';

export default function GamesPage() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [ordering, setOrdering] = useState('-rating');
  const [page, setPage] = useState(1);

  const genresParam = useMemo(() => selectedGenres.join(','), [selectedGenres]);
  const platformsParam = useMemo(() => selectedPlatforms.join(','), [selectedPlatforms]);

  const [debouncedGenres] = useDebounce(genresParam, 300);
  const [debouncedPlatforms] = useDebounce(platformsParam, 300);
  const [debouncedOrdering] = useDebounce(ordering, 300);
  const [debouncedPage] = useDebounce(page, 150);

  /* ─── Static Queries ─── */

  const { data: genres } = useQuery<Genre[]>({
    queryKey: ['genres'],
    queryFn: RAWG.genres,
    staleTime: 1000 * 60 * 60 * 24,
  });

  const { data: platforms } = useQuery<Platform[]>({
    queryKey: ['platforms'],
    queryFn: RAWG.platforms,
    staleTime: 1000 * 60 * 60 * 24,
  });

  /* ─── Games Query ─── */

  const {
    data: gamesData,
    isFetching,
    isError,
  } = useQuery<GamesResponse>({
    queryKey: [
      'games',
      debouncedGenres,
      debouncedPlatforms,
      debouncedOrdering,
      debouncedPage,
    ],
    queryFn: () =>
      RAWG.games({
        genres: debouncedGenres,
        platforms: debouncedPlatforms,
        ordering: debouncedOrdering,
        page: debouncedPage,
        page_size: 20,
      }),
    placeholderData: keepPreviousData, // ✅ جایگزین keepPreviousData قدیمی
    staleTime: 1000 * 30,
    gcTime: 1000 * 60 * 5, // ✅ جایگزین cacheTime
  });

  /* ─── Options ─── */

  const genreOptions: SelectOption[] =
    genres?.map((g) => ({
      value: String(g.id),
      label: g.name,
      group: 'Genres',
    })) ?? [];

  const platformOptions: SelectOption[] =
    platforms?.map((p) => ({
      value: String(p.id),
      label: p.name,
      group: 'Platforms',
    })) ?? [];

  const orderingOptions: SelectOption[] = [
    { value: '-rating', label: '⭐ Highest Rated' },
    { value: '-released', label: '📅 Newest' },
    { value: 'released', label: '📅 Oldest' },
    { value: '-added', label: '🔥 Most Popular' },
    { value: 'name', label: '🔤 Name A–Z' },
    { value: '-name', label: '🔤 Name Z–A' },
  ];

  const totalPages = gamesData?.count ? Math.ceil(gamesData.count / 20) : 0;

  /* ─── Render ─── */

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <div className="border-b border-white/5 px-6 py-8 bg-gradient-to-r from-violet-900/30 to-gray-900">
        <h1 className="text-3xl font-bold mb-1">🎮 Games Library</h1>
        <p className="text-gray-400 text-sm">
          {gamesData?.count
            ? `Explore ${gamesData.count.toLocaleString()} games`
            : 'Loading games...'}
        </p>
      </div>

      {/* Filters */}
      <div className="px-6 py-5 bg-gray-900/60 border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          <AdvancedSelect
            label="Genre"
            options={genreOptions}
            value={selectedGenres}
            onChange={(v) => {
              setSelectedGenres(v);
              setPage(1);
            }}
            clearable
            loading={!genres}
          />

          <AdvancedSelect
            label="Platform"
            options={platformOptions}
            value={selectedPlatforms}
            onChange={(v) => {
              setSelectedPlatforms(v);
              setPage(1);
            }}
            clearable
            loading={!platforms}
          />

          <AdvancedSelect
            label="Sort By"
            options={orderingOptions}
            value={[ordering]}
            onChange={(v) => v[0] && setOrdering(v[0])}
            clearable={false}
            closeOnSelect
          />
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* ─── Error ─── */}
        {isError && (
          <div className="py-20 text-center text-red-400">
            ❌ Failed to load games
          </div>
        )}

        {/* ─── Skeleton (اولین بار لود) ─── */}
        {isFetching && !gamesData && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-72 rounded-2xl bg-gray-800/60 animate-pulse" />
            ))}
          </div>
        )}

        {/* ─── Game Grid ─── */}
        {gamesData?.results && (
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-5 transition-opacity duration-200 ${isFetching ? 'opacity-50' : 'opacity-100'}`}>
            {gamesData.results.map((game: Game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}

        {/* ─── Fetching Overlay (صفحه‌بندی یا فیلتر جدید) ─── */}
        {isFetching && gamesData && (
          <div className="flex justify-center mt-4">
            <div className="flex items-center gap-2 text-sm text-violet-400">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/>
              </svg>
              Updating...
            </div>
          </div>
        )}

        {/* ─── Pagination ─── */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-10 flex-wrap">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1 || isFetching}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              ← Prev
            </button>

            {/* Page numbers */}
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const start = Math.max(1, Math.min(page - 2, totalPages - 4));
              const p = start + i;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  disabled={isFetching}
                  className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                    p === page
                      ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {p}
                </button>
              );
            })}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || isFetching}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Next →
            </button>

            <span className="text-xs text-gray-500">
              Page {page} of {totalPages.toLocaleString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
