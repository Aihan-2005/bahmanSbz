'use client';

/**
 * components/dashboard/Header.tsx
 *
 * FIX: Avatar now has a `name` prop so it shows initials when image fails/missing
 * FIX: Active page title is derived from the current pathname for better UX
 */

import {
  Box,
  Button,
  Flex,
  Text,
  Avatar,
  HStack,
} from '@chakra-ui/react';
import { useAuthStore } from '@/store/auth.store';
import { useRouter, usePathname } from 'next/navigation';

// Map route prefixes → human-readable titles
const PAGE_TITLES: Record<string, string> = {
  '/dashboard/games':    '🎮 Games',
  '/dashboard/products': '📦 Products',
  '/dashboard/users':    '👥 Users',
  '/dashboard':          '🏠 Dashboard',
};

function getPageTitle(pathname: string): string {
  // Check longest match first
  for (const [prefix, title] of Object.entries(PAGE_TITLES)) {
    if (pathname.startsWith(prefix)) return title;
  }
  return 'Dashboard';
}

export default function Header() {
  const router   = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  return (
    <Flex
      px={6}
      h="64px"
      align="center"
      justify="space-between"
      borderBottom="1px solid"
      borderColor="gray.200"
      bg="white"
      position="sticky"
      top={0}
      zIndex={10}
      boxShadow="sm"
    >
      {/* Current page title */}
      <Text fontWeight="bold" fontSize="md">
        {getPageTitle(pathname)}
      </Text>

      {/* User info + logout */}
      <HStack spacing={3}>
        <Text fontSize="sm" color="gray.600" display={{ base: 'none', md: 'block' }}>
          {user?.username}
        </Text>

        <Avatar
          size="sm"
          src={user?.image}
          name={user?.username ?? 'User'}   // shows initials as fallback
        />

        <Button size="sm" variant="outline" colorScheme="red" onClick={handleLogout}>
          Logout
        </Button>
      </HStack>
    </Flex>
  );
}
