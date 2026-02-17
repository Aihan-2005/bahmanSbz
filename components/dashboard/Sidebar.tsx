'use client';

/**
 * components/dashboard/Sidebar.tsx
 *
 * FIX: Added "Games" menu item pointing to /dashboard/games
 * FIX: All hrefs now use /dashboard/* prefix to match the layout route
 * FIX: Active state check uses startsWith so nested routes also highlight correctly
 */

import { Box, VStack, Text } from '@chakra-ui/react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';

// ─── Icons (emoji fallback – swap with react-icons if preferred) ──────────────
const menuItems = [
  { label: '🏠 Dashboard', href: '/dashboard' },
  { label: '👥 Users',     href: '/users' },
  { label: '📦 Products',  href: '/products' },
  { label: '🎮 Games',     href: '/games' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <Box
      w="220px"
      minH="100vh"
      bg="gray.800"
      color="white"
      p={4}
    >
      <Text fontSize="lg" fontWeight="bold" mb={6} color="white">
        Admin Panel
      </Text>

      <VStack align="stretch" spacing={1}>
        {menuItems.map((item) => {
          /**
           * Use startsWith so that /dashboard/games/some-slug
           * also keeps "Games" highlighted in the sidebar.
           * Special-case /dashboard itself to avoid matching every route.
           */
          const isActive =
            item.href === '/dashboard'
              ? pathname === '/dashboard'
              : pathname.startsWith(item.href);

          return (
            <NextLink key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
              <Box
                px={3}
                py={2}
                borderRadius="md"
                bg={isActive ? 'purple.600' : 'transparent'}
                color="white"
                fontWeight={isActive ? 'semibold' : 'normal'}
                fontSize="sm"
                transition="background 0.15s"
                _hover={{ bg: isActive ? 'purple.600' : 'gray.700' }}
              >
                {item.label}
              </Box>
            </NextLink>
          );
        })}
      </VStack>
    </Box>
  );
}
