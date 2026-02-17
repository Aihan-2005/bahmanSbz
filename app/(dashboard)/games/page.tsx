'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchGames, fetchGenres, fetchPlatforms } from '@/lib/rawg';
import { GameCard } from '@/components/GameCard';
import { AdvancedSelect } from '@/components/ui/AdvancedSelect';
import type { SelectOption } from '@/components/ui/AdvancedSelect';

interface Genre {
  id: number;
  name: string;
}

interface Platform {
  id: number;
  name: string;
}

interface Game {
  id: number;
  slug: string;
  name: string;
  background_image: string | null;
  rating: number;
  released: string | null;
  genres: Genre[];
  platforms: { platform: Platform }[];
}

interface GamesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Game[];
}

export default function GamesPage() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [ordering, setOrdering] = useState<string>('-rating');
  const [page, setPage] = useState(1);

  const { data: genresData } = useQuery<{ results: Genre[] }>({
    queryKey: ['genres'],
    queryFn: fetchGenres,
  });

  const { data: platformsData } = useQuery<{ results: Platform[] }>({
    queryKey: ['platforms'],
    queryFn: fetchPlatforms,
  });

  const { data: gamesData, isLoading, isError } = useQuery<GamesResponse>({
    queryKey: ['games', selectedGenres, selectedPlatforms, ordering, page],
    queryFn: () =>
      fetchGames({
        genres: selectedGenres.join(','),
        platforms: selectedPlatforms.join(','),
        ordering,
        page,
        page_size: 20,
      }),
  });

  const genreOptions: SelectOption[] = (genresData?.results ?? []).map((g) => ({
    value: String(g.id),
    label: g.name,
    group: 'Genres',
  }));

  const platformOptions: SelectOption[] = (platformsData?.results ?? []).map((p) => ({
    value: String(p.id),
    label: p.name,
    group: 'Platforms',
  }));

  const orderingOptions: SelectOption[] = [
    { value: '-rating', label: '⭐ Highest Rated' },
    { value: '-released', label: '📅 Newest' },
    { value: 'released', label: '📅 Oldest' },
    { value: '-added', label: '🔥 Most Popular' },
    { value: 'name', label: '🔤 Name A-Z' },
    { value: '-name', label: '🔤 Name Z-A' },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-900/40 to-gray-900 border-b border-white/5 px-6 py-8">
        <h1 className="text-3xl font-bold text-white mb-1">🎮 Games Library</h1>
        <p className="text-gray-400 text-sm">
          Explore {gamesData?.count?.toLocaleString() ?? '...'} games from RAWG database
        </p>
      </div>

      {/* Filters */}
      <div className="px-6 py-5 bg-gray-900/60 border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          <AdvancedSelect
            options={genreOptions}
            value={selectedGenres}
            onChange={(val) => {
              setSelectedGenres(val);
              setPage(1);
            }}
            placeholder="All Genres"
            label="Genre"
            clearable
            maxHeight={280}
            loading={!genresData}
          />
          <AdvancedSelect
            options={platformOptions}
            value={selectedPlatforms}
            onChange={(val) => {
              setSelectedPlatforms(val);
              setPage(1);
            }}
            placeholder="All Platforms"
            label="Platform"
            clearable
            maxHeight={280}
            loading={!platformsData}
          />
          <AdvancedSelect
            options={orderingOptions}
            value={[ordering]}
            onChange={(val) => {
              if (val[0]) {
                setOrdering(val[0]);
                setPage(1);
              }
            }}
            placeholder="Sort by..."
            label="Sort By"
            closeOnSelect
            clearable={false}
            maxHeight={280}
          />
        </div>

        {/* Active filters summary */}
        {(selectedGenres.length > 0 || selectedPlatforms.length > 0) && (
          <div className="max-w-7xl mx-auto mt-3 flex flex-wrap gap-2">
            {selectedGenres.map((id) => {
              const opt = genreOptions.find((o) => o.value === id);
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-violet-900/60 text-violet-300 border border-violet-700/50"
                >
                  {opt?.label}
                  <button
                    onClick={() =>
                      setSelectedGenres((prev) => prev.filter((v) => v !== id))
                    }
                    className="hover:text-white transition-colors"
                    aria-label={`Remove ${opt?.label} filter`}
                  >
                    ×
                  </button>
                </span>
              );
            })}
            {selectedPlatforms.map((id) => {
              const opt = platformOptions.find((o) => o.value === id);
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-900/60 text-blue-300 border border-blue-700/50"
                >
                  {opt?.label}
                  <button
                    onClick={() =>
                      setSelectedPlatforms((prev) => prev.filter((v) => v !== id))
                    }
                    className="hover:text-white transition-colors"
                    aria-label={`Remove ${opt?.label} filter`}
                  >
                    ×
                  </button>
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Games Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="rounded-2xl bg-gray-800/60 animate-pulse h-72" />
            ))}
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="text-5xl mb-4">😵</span>
            <p className="text-red-400 font-medium">Failed to load games</p>
            <p className="text-gray-500 text-sm mt-1">
              Check your RAWG API key in .env.local
            </p>
          </div>
        )}

        {!isLoading && !isError && gamesData?.results?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="text-5xl mb-4">🔍</span>
            <p className="text-gray-400 font-medium">No games found</p>
            <p className="text-gray-500 text-sm mt-1">Try changing your filters</p>
          </div>
        )}

        {!isLoading && !isError && gamesData && gamesData.results && gamesData.results.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {gamesData.results.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {gamesData && (gamesData.previous || gamesData.next) && (
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={!gamesData.previous}
              className="px-5 py-2.5 rounded-xl bg-gray-800 text-sm font-medium disabled:opacity-40 hover:bg-gray-700 transition-colors disabled:cursor-not-allowed"
            >
              ← Previous
            </button>
            <span className="text-gray-500 text-sm tabular-nums">Page {page}</span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={!gamesData.next}
              className="px-5 py-2.5 rounded-xl bg-gray-800 text-sm font-medium disabled:opacity-40 hover:bg-gray-700 transition-colors disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
