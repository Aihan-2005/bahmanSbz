'use client';

import Image from 'next/image';
import Link from 'next/link';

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

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="group block rounded-2xl overflow-hidden bg-gray-800/60 border border-white/5 hover:border-violet-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-violet-900/20 hover:-translate-y-1"
    >
      {/* Image container - MUST have relative + fixed height */}
      <div className="relative w-full h-44 bg-gray-700/50 overflow-hidden">
        {game.background_image ? (
          <Image
            src={game.background_image}
            alt={game.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            unoptimized
          />
        ) : (
          <div className="flex items-center justify-center h-full text-4xl">🎮</div>
        )}

        {/* Rating badge */}
        {game.rating > 0 && (
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-sm text-yellow-400 text-xs font-bold">
            ⭐ {game.rating.toFixed(1)}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-white text-sm leading-snug line-clamp-2 mb-2 group-hover:text-violet-300 transition-colors">
          {game.name}
        </h3>

        {/* Genres */}
        {game.genres?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {game.genres.slice(0, 2).map((g) => (
              <span
                key={g.id}
                className="px-2 py-0.5 rounded-md text-xs bg-violet-900/40 text-violet-300 border border-violet-700/30"
              >
                {g.name}
              </span>
            ))}
          </div>
        )}

        {/* Released date */}
        {game.released && (
          <p className="text-xs text-gray-500 mt-1">
            {new Date(game.released).getFullYear()}
          </p>
        )}
      </div>
    </Link>
  );
}
