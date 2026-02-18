// 'use client';

// import { useState } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { fetchUsers } from '@/lib/dummyjson';
// import type { DJUser } from '@/lib/dummyjson';
// import Link from 'next/link';
// import Image from 'next/image';

// const PAGE_SIZE = 12;

// export default function UsersPage() {
//   const [search, setSearch] = useState('');
//   const [page, setPage] = useState(1);

//   const { data, isLoading } = useQuery({
//     queryKey: ['users', search, page],
//     queryFn: () =>
//       fetchUsers({
//         search: search || undefined,
//         limit: PAGE_SIZE,
//         skip: (page - 1) * PAGE_SIZE,
//       }),
//     placeholderData: (prev) => prev,
//   });

//   const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1;

//   return (
//     <div className="min-h-screen bg-gray-950 text-white">
//       {/* Header */}
//       <div className="bg-gradient-to-r from-blue-900/40 to-gray-900 border-b border-white/5 px-6 py-8">
//         <h1 className="text-3xl font-bold mb-1">👥 Users</h1>
//         <p className="text-gray-400 text-sm">{data?.total ?? '...'} users total</p>
//       </div>

//       {/* Search */}
//       <div className="px-6 py-5 bg-gray-900/60 border-b border-white/5">
//         <div className="max-w-7xl mx-auto">
//           <div className="relative max-w-sm">
//             <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//               <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//             </svg>
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => { setSearch(e.target.value); setPage(1); }}
//               placeholder="Search users..."
//               className="w-full bg-gray-800/60 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Grid */}
//       <div className="max-w-7xl mx-auto px-6 py-8">
//         {isLoading ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
//             {Array.from({ length: 12 }).map((_, i) => (
//               <div key={i} className="rounded-2xl bg-gray-800/60 animate-pulse h-52" />
//             ))}
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
//             {data?.users.map((user: DJUser) => (
//               <Link
//                 key={user.id}
//                 href={`/users/${user.id}`}
//                 className="group bg-gray-900/60 hover:bg-gray-800/80 border border-white/5 hover:border-blue-500/30 rounded-2xl p-5 transition-all duration-200 cursor-pointer"
//               >
//                 <div className="flex flex-col items-center text-center">
//                   <Image
//                     src={user.image}
//                     alt={`${user.firstName} ${user.lastName}`}
//                     width={64}
//                     height={64}
//                     className="rounded-full object-cover ring-2 ring-white/10 group-hover:ring-blue-500/40 transition-all mb-3"
//                   />
//                   <p className="font-semibold text-white text-sm">
//                     {user.firstName} {user.lastName}
//                   </p>
//                   <p className="text-gray-400 text-xs mt-0.5">{user.email}</p>
//                   <span className={`mt-2 inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                     user.role === 'admin'
//                       ? 'bg-violet-900/60 text-violet-300 border border-violet-700/50'
//                       : 'bg-gray-800 text-gray-400 border border-white/10'
//                   }`}>
//                     {user.role}
//                   </span>
//                   <p className="text-gray-500 text-xs mt-2">
//                     {user.company?.department} · {user.address?.city}
//                   </p>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         )}

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="flex justify-center items-center gap-3 mt-10">
//             <button
//               onClick={() => setPage((p) => Math.max(1, p - 1))}
//               disabled={page === 1}
//               className="px-5 py-2.5 rounded-xl bg-gray-800 text-sm font-medium disabled:opacity-40 hover:bg-gray-700 transition-colors"
//             >
//               ← Prev
//             </button>
//             <span className="text-gray-500 text-sm tabular-nums">
//               {page} / {totalPages}
//             </span>
//             <button
//               onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//               disabled={page === totalPages}
//               className="px-5 py-2.5 rounded-xl bg-gray-800 text-sm font-medium disabled:opacity-40 hover:bg-gray-700 transition-colors"
//             >
//               Next →
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import Image from 'next/image';

import { fetchUsers } from '@/lib/dummyjson';
import type { DJUser } from '@/lib/dummyjson';

const PAGE_SIZE = 12;

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const {
    data,
    isLoading,
  } = useQuery({
    queryKey: ['users', search, page],
    queryFn: () =>
      fetchUsers({
        search: search || undefined,
        limit: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
      }),
    placeholderData: (prev) => prev,
  });

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900/40 to-gray-900 border-b border-white/5 px-6 py-8">
        <h1 className="text-3xl font-bold mb-1">👥 Users</h1>
        <p className="text-gray-400 text-sm">
          {data?.total ?? '...'} users total
        </p>
      </header>

      {/* Search */}
      <section className="px-6 py-5 bg-gray-900/60 border-b border-white/5">
        <div className="max-w-sm relative">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search users..."
            className="w-full bg-gray-800/60 border border-white/10 rounded-xl pl-4 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </section>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: PAGE_SIZE }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-gray-800/60 animate-pulse h-52"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {data?.users.map((user: DJUser) => (
              <Link
                key={user.id}
                href={`/users/${user.id}`}
                className="group bg-gray-900/60 hover:bg-gray-800/80 border border-white/5 hover:border-blue-500/30 rounded-2xl p-5 transition"
              >
                <div className="flex flex-col items-center text-center">
                  <Image
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    width={64}
                    height={64}
                    className="rounded-full object-cover mb-3"
                  />

                  <p className="font-semibold text-sm">
                    {user.firstName} {user.lastName}
                  </p>

                  <p className="text-gray-400 text-xs">{user.email}</p>

                  <span className="mt-2 text-xs px-2.5 py-0.5 rounded-full bg-gray-800 border border-white/10">
                    {user.role}
                  </span>

                  <p className="text-gray-500 text-xs mt-2">
                    {user.company?.department} · {user.address?.city}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-4 mt-10">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg bg-gray-800 disabled:opacity-40"
            >
              ← Prev
            </button>

            <span className="text-sm text-gray-500">
              {page} / {totalPages}
            </span>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-lg bg-gray-800 disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

//test