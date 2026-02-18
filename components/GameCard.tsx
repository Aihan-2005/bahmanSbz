// 'use client';

// import Image from 'next/image';
// import Link from 'next/link';

// import type { Game } from '@/lib/rawg';

// export function GameCard({ game }: { game: Game }) {
//   return (
//     <Link
//       href={`/games/${game.slug}`}
//       className="group relative rounded-2xl overflow-hidden bg-gray-900 border border-white/5 hover:border-violet-500/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-900/30"
//     >
//       {/* Image */}
//       <div className="relative h-52 bg-gray-800">
//         {game.background_image ? (
//           <Image
//             src={game.background_image}
//             alt={game.name}
//             fill
//             className="object-cover transition-transform duration-500 group-hover:scale-110"
//             sizes="(max-width: 768px) 100vw, 25vw"
//             priority={false}
//           />
//         ) : (
//           <div className="flex items-center justify-center h-full text-5xl">
//             🎮
//           </div>
//         )}

//         {/* Rating */}
//         {game.rating > 0 && (
//           <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur text-yellow-400 text-xs font-bold">
//             ⭐ {game.rating.toFixed(1)}
//           </div>
//         )}
//       </div>

//       {/* Content */}
//       <div className="p-4 space-y-2">
//         <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-violet-300 transition-colors">
//           {game.name}
//         </h3>

//         {/* Genres */}
//         <div className="flex flex-wrap gap-1">
//           {game.genres.slice(0, 2).map((g) => (
//             <span
//               key={g.id}
//               className="text-[10px] px-2 py-0.5 rounded-md bg-violet-900/40 text-violet-300 border border-violet-700/30"
//             >
//               {g.name}
//             </span>
//           ))}
//         </div>

//         {/* Footer */}
//         <div className="flex justify-between items-center text-xs text-gray-500 pt-1">
//           {game.released && <span>{new Date(game.released).getFullYear()}</span>}
//           <span>{game.platforms.length} Platforms</span>
//         </div>
//       </div>
//     </Link>
//   );
// }

import Image from 'next/image';
import Link from 'next/link';
import type { Game } from '@/lib/rawg';

export function GameCard({ game }: { game: Game }) {
  return (
    <Link
      href={`/games/${game.slug}`}
      aria-label={`View details for ${game.name}`}
      className="group block rounded-2xl overflow-hidden bg-gray-900 border border-white/5 hover:border-violet-500/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-900/30"
    >
      <div className="relative h-52 bg-gray-800">
        {game.background_image ? (
          <Image
            src={game.background_image}
            alt={game.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-5xl">
            🎮
          </div>
        )}

        {game.rating > 0 && (
          <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/70 text-yellow-400 text-xs font-bold">
            ⭐ {game.rating.toFixed(1)}
          </div>
        )}
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-violet-300">
          {game.name}
        </h3>
      </div>
    </Link>
  );
}
