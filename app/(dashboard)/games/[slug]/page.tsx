// 'use client';

// import { useRouter } from 'next/navigation';
// import { useEffect, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { fetchGameBySlug, type GameDetail } from '@/lib/rawg';
// import Image from 'next/image';

// interface PageProps {
//   params: Promise<{ slug: string }>;
// }

// export default function GameDetailPage({ params }: PageProps) {
//   const router = useRouter();
//   const [slug, setSlug] = useState<string | null>(null);

//   useEffect(() => {
//     params.then((resolved) => setSlug(resolved.slug));
//   }, [params]);

//   const {
//     data: game,
//     isLoading,
//     error,
//   } = useQuery<GameDetail>({
//     queryKey: ['game', slug],
//     queryFn: () => fetchGameBySlug(slug!),
//     enabled: !!slug,
//   });

//   // ── Loading ──────────────────────────────────────────────────────────────────
//   if (!slug || isLoading) {
//     return (
//       <div className="flex items-center justify-center h-96">
//         <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="max-w-4xl mx-auto px-6 py-8">
//         <button
//           onClick={() => router.back()}
//           className="mb-5 flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
//         >
//           ← Back to Games
//         </button>
//         <div className="flex items-center gap-3 bg-red-900/30 border border-red-700/50 text-red-300 rounded-xl px-5 py-4">
//           <span className="text-xl">⚠️</span>
//           <p className="text-sm">Failed to load game details. Please try again.</p>
//         </div>
//       </div>
//     );
//   }

//   if (!game) return null;

//   const metacriticColor =
//     game.metacritic >= 75
//       ? 'bg-green-900/40 text-green-300 border-green-700/50'
//       : game.metacritic >= 50
//       ? 'bg-yellow-900/40 text-yellow-300 border-yellow-700/50'
//       : 'bg-red-900/40 text-red-300 border-red-700/50';

//   // ── Render ───────────────────────────────────────────────────────────────────
//   return (
//     <div className="max-w-4xl mx-auto px-6 py-8 text-white">
//       <button
//         onClick={() => router.back()}
//         className="mb-5 flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
//       >
//         ← Back to Games
//       </button>

//       {/* Cover image */}
//       <div className="relative h-72 rounded-2xl overflow-hidden mb-6 bg-gray-800">
//         {game.background_image ? (
//           <Image
//             src={game.background_image}
//             alt={game.name}
//             fill
//             className="object-cover"
//             priority
//           />
//         ) : (
//           <div className="flex items-center justify-center h-full text-6xl">🎮</div>
//         )}
//       </div>

//       {/* Title + rating */}
//       <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
//         <h1 className="text-2xl font-bold">{game.name}</h1>
//         {game.rating > 0 && (
//           <span className="px-3 py-1 rounded-lg text-sm font-semibold bg-yellow-900/40 text-yellow-300 border border-yellow-700/50">
//             ⭐ {game.rating.toFixed(1)} / 5
//           </span>
//         )}
//       </div>

//       {/* Metacritic */}
//       {game.metacritic && (
//         <span
//           className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold border mb-4 ${metacriticColor}`}
//         >
//           Metacritic: {game.metacritic}
//         </span>
//       )}

//       {/* Genres */}
//       {game.genres?.length > 0 && (
//         <div className="flex flex-wrap gap-2 mb-4">
//           {game.genres.map((g) => (
//             <span
//               key={g.id}
//               className="px-3 py-1 rounded-lg text-xs font-medium bg-violet-900/40 text-violet-300 border border-violet-700/50"
//             >
//               {g.name}
//             </span>
//           ))}
//         </div>
//       )}

//       <hr className="border-white/10 my-5" />

//       {/* Info grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//         {game.released && (
//           <div className="bg-gray-800/60 rounded-xl p-4 border border-white/5">
//             <p className="text-xs text-gray-400 mb-1">Released</p>
//             <p className="font-semibold text-sm">
//               {new Date(game.released).toLocaleDateString('en-US', {
//                 year: 'numeric',
//                 month: 'long',
//                 day: 'numeric',
//               })}
//             </p>
//           </div>
//         )}

//         {game.playtime > 0 && (
//           <div className="bg-gray-800/60 rounded-xl p-4 border border-white/5">
//             <p className="text-xs text-gray-400 mb-1">Average Playtime</p>
//             <p className="font-semibold text-sm">{game.playtime} hours</p>
//           </div>
//         )}

//         {game.developers?.length > 0 && (
//           <div className="bg-gray-800/60 rounded-xl p-4 border border-white/5">
//             <p className="text-xs text-gray-400 mb-1">Developer</p>
//             <p className="font-semibold text-sm">
//               {game.developers.map((d) => d.name).join(', ')}
//             </p>
//           </div>
//         )}

//         {game.publishers?.length > 0 && (
//           <div className="bg-gray-800/60 rounded-xl p-4 border border-white/5">
//             <p className="text-xs text-gray-400 mb-1">Publisher</p>
//             <p className="font-semibold text-sm">
//               {game.publishers.map((p) => p.name).join(', ')}
//             </p>
//           </div>
//         )}

//         {game.esrb_rating && (
//           <div className="bg-gray-800/60 rounded-xl p-4 border border-white/5">
//             <p className="text-xs text-gray-400 mb-1">ESRB Rating</p>
//             <p className="font-semibold text-sm">{game.esrb_rating.name}</p>
//           </div>
//         )}

//         {game.ratings_count > 0 && (
//           <div className="bg-gray-800/60 rounded-xl p-4 border border-white/5">
//             <p className="text-xs text-gray-400 mb-1">Total Ratings</p>
//             <p className="font-semibold text-sm">{game.ratings_count.toLocaleString()}</p>
//           </div>
//         )}
//       </div>

//       {/* Platforms */}
//       {game.platforms?.length > 0 && (
//         <div className="mb-6">
//           <p className="font-semibold mb-2 text-sm text-gray-400">Platforms</p>
//           <div className="flex flex-wrap gap-2">
//             {game.platforms.map(({ platform }) => (
//               <span
//                 key={platform.id}
//                 className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-700/60 text-gray-300 border border-white/5"
//               >
//                 {platform.name}
//               </span>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Tags */}
//       {game.tags?.length > 0 && (
//         <div className="mb-6">
//           <p className="font-semibold mb-2 text-sm text-gray-400">Tags</p>
//           <div className="flex flex-wrap gap-2">
//             {game.tags.slice(0, 10).map((tag) => (
//               <span
//                 key={tag.id}
//                 className="px-2.5 py-1 rounded-md text-xs border border-white/10 text-gray-400"
//               >
//                 {tag.name}
//               </span>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Description */}
//       {game.description_raw && (
//         <div className="bg-gray-800/60 rounded-xl p-5 border border-white/5 mb-6">
//           <p className="font-semibold mb-3 text-sm text-gray-400">About</p>
//           <p className="text-sm text-gray-300 leading-relaxed line-clamp-10">
//             {game.description_raw}
//           </p>
//         </div>
//       )}

//       {/* Website */}
//       {game.website && (
//         <a
//           href={game.website}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-violet-600/50 text-violet-400 text-sm hover:bg-violet-900/30 transition-colors"
//         >
//           🌐 Official Website
//         </a>
//       )}
//     </div>
//   );
// }


'use client';

import { useRouter, useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';

import { RAWG, type GameDetail } from '@/lib/rawg';

export default function GameDetailPage() {
  const router = useRouter();
  const params = useParams<{ slug: string }>();

  const slug = params?.slug;

  const {
    data: game,
    isLoading,
    isError,
  } = useQuery<GameDetail>({
    queryKey: ['game', slug],
    queryFn: () => RAWG.game(slug as string),
    enabled: typeof slug === 'string' && slug.length > 0,
  });

  /* ───────── Loading ───────── */
  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <div className="w-10 h-10 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  /* ───────── Error ───────── */
  if (isError || !game) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12 text-white">
        <button
          onClick={() => router.back()}
          className="text-sm text-gray-400 hover:text-white transition"
        >
          ← Back
        </button>

        <p className="mt-6 text-red-400">
          Failed to load game details
        </p>
      </div>
    );
  }

  /* ───────── Content ───────── */
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 text-white space-y-6">
      <button
        onClick={() => router.back()}
        className="text-sm text-gray-400 hover:text-white transition"
      >
        ← Back to games
      </button>

      <div className="relative h-80 rounded-2xl overflow-hidden bg-gray-800">
        {game.background_image && (
          <Image
            src={game.background_image}
            alt={game.name}
            fill
            className="object-cover"
            priority
          />
        )}
      </div>

      <h1 className="text-3xl font-bold">{game.name}</h1>

      {game.description_raw && (
        <p className="text-gray-300 leading-relaxed">
          {game.description_raw}
        </p>
      )}
    </div>
  );
}
