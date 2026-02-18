'use client';

import { Box, VStack, Text, HStack } from '@chakra-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { label: 'Dashboard', href: '/dashboard', icon: '🏠' },
  { label: 'Users', href: '/users', icon: '👥' },
  { label: 'Products', href: '/products', icon: '📦' },
  { label: 'Games', href: '/games', icon: '🎮' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <Box
      w="240px"
      minH="100vh"
      bg="gray.900"
      color="gray.100"
      px={4}
      py={6}
      borderRight="1px solid"
      borderColor="whiteAlpha.100"
    >
      {/* Logo */}
      <Text
        fontSize="xl"
        fontWeight="bold"
        mb={8}
        px={2}
        color="white"
      >
        Admin Panel
      </Text>

      {/* Menu */}
      <VStack align="stretch" spacing={1}>
        {menuItems.map((item) => {
          const isActive =
            item.href === '/dashboard'
              ? pathname === '/dashboard'
              : pathname.startsWith(item.href);

          return (
            <Link key={item.href} href={item.href}>
              <HStack
                px={3}
                py={2.5}
                borderRadius="lg"
                spacing={3}
                bg={isActive ? 'purple.600' : 'transparent'}
                color={isActive ? 'white' : 'gray.300'}
                fontWeight={isActive ? 'semibold' : 'medium'}
                transition="all 0.15s"
                _hover={{
                  bg: isActive ? 'purple.600' : 'whiteAlpha.100',
                  color: 'white',
                }}
              >
                <Text fontSize="lg">{item.icon}</Text>
                <Text fontSize="sm">{item.label}</Text>
              </HStack>
            </Link>
          );
        })}
      </VStack>
    </Box>
  );
}
