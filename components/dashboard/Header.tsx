// 'use client';

// import {
//   Flex,
//   Text,
//   Avatar,
//   Button,
//   HStack,
//   Box,
//   Badge,
// } from '@chakra-ui/react';
// import { usePathname, useRouter } from 'next/navigation';
// import { useAuthStore } from '@/store/auth.store';

// const PAGE_META: Record<
//   string,
//   { title: string; subtitle: string }
// > = {
//   '/dashboard': {
//     title: 'Dashboard',
//     subtitle: 'System overview & analytics',
//   },
//   '/dashboard/products': {
//     title: 'Products',
//     subtitle: 'Manage your inventory',
//   },
//   '/dashboard/games': {
//     title: 'Games',
//     subtitle: 'RAWG games management',
//   },
// };

// function getMeta(pathname: string) {
//   return (
//     Object.entries(PAGE_META).find(([key]) =>
//       pathname.startsWith(key)
//     )?.[1] ?? PAGE_META['/dashboard']
//   );
// }

// export default function Header() {
//   const pathname = usePathname();
//   const router = useRouter();
//   const { user, logout } = useAuthStore();

//   const meta = getMeta(pathname);

//   return (
//     <Flex
//       h="84px"
//       px={10}
//       align="center"
//       justify="space-between"
//       position="sticky"
//       top={0}
//       zIndex={20}
//       style={{
//         backdropFilter: 'blur(14px)',
//         backgroundColor: 'rgba(255,255,255,0.8)',
//         borderBottom: '1px solid rgba(0,0,0,0.08)',
//       }}
//     >
//       {/* LEFT */}
//       <Box>
//         <Text
//           fontSize="2xl"
//           fontWeight="800"
//           letterSpacing="-0.6px"
//           style={{
//             background: 'linear-gradient(90deg, #7c3aed, #ec4899)',
//             WebkitBackgroundClip: 'text',
//             WebkitTextFillColor: 'transparent',
//           }}
//         >
//           {meta.title}
//         </Text>

//         <Text fontSize="sm" color="gray.500">
//           {meta.subtitle}
//         </Text>
//       </Box>

//       {/* RIGHT */}
//       <HStack spacing={6}>
//         <HStack spacing={3}>
//           <Avatar
//             size="sm"
//             src={user?.image}
//             name={user?.username ?? 'Admin'}
//           />
//           <Box lineHeight="1">
//             <Text fontSize="sm" fontWeight="600">
//               {user?.username}
//             </Text>
//             <Badge
//               fontSize="10px"
//               px={2}
//               borderRadius="md"
//               style={{
//                 backgroundColor: 'rgba(124,58,237,0.15)',
//                 color: '#7c3aed',
//               }}
//             >
//               ADMIN
//             </Badge>
//           </Box>
//         </HStack>

//         <Button
//           size="sm"
//           px={6}
//           color="white"
//           style={{
//             background: 'linear-gradient(90deg, #7c3aed, #ec4899)',
//           }}
//           _hover={{ opacity: 0.9 }}
//           onClick={() => {
//             logout();
//             router.replace('/login');
//           }}
//         >
//           Logout
//         </Button>
//       </HStack>
//     </Flex>
//   );
// }

'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': {
    title: 'Dashboard',
    subtitle: 'System overview & analytics',
  },
  '/dashboard/products': {
    title: 'Products',
    subtitle: 'Manage your inventory',
  },
  '/dashboard/games': {
    title: 'Games',
    subtitle: 'RAWG games management',
  },
};

function getMeta(pathname: string) {
  return (
    Object.entries(PAGE_META).find(([key]) => pathname.startsWith(key))?.[1] ??
    PAGE_META['/dashboard']
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const meta = getMeta(pathname);

  return (
    <header className="h-[72px] px-8 flex items-center justify-between sticky top-0 z-20 border-b border-white/5 bg-gray-950/80 backdrop-blur-xl">

      {/* LEFT — Page title */}
      <div className="flex flex-col gap-0.5">
        <h1
          className="text-xl font-extrabold tracking-tight leading-none"
          style={{
            background: 'linear-gradient(90deg, #a78bfa, #f472b6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {meta.title}
        </h1>
        <p className="text-xs text-gray-500 leading-none">{meta.subtitle}</p>
      </div>

      {/* RIGHT — User + Logout */}
      <div className="flex items-center gap-5">

        {/* User info */}
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="relative">
            {user?.image ? (
              <img
                src={user.image}
                alt={user.username ?? 'Admin'}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-violet-500/40"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center text-white text-sm font-bold ring-2 ring-violet-500/40">
                {(user?.username ?? 'A')[0].toUpperCase()}
              </div>
            )}
            {/* Online dot */}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-gray-950" />
          </div>

          {/* Name + badge */}
          <div className="flex flex-col gap-1 leading-none">
            <span className="text-sm font-semibold text-white">
              {user?.username ?? 'Admin'}
            </span>
            <span className="self-start text-[10px] font-semibold px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-400 border border-violet-500/20 tracking-wider">
              ADMIN
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-white/10" />

        {/* Logout button */}
        <button
          onClick={() => {
            logout();
            router.replace('/login');
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{
            background: 'linear-gradient(90deg, #7c3aed, #ec4899)',
            boxShadow: '0 0 16px rgba(124,58,237,0.3)',
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
            />
          </svg>
          Logout
        </button>
      </div>
    </header>
  );
}
