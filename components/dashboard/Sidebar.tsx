'use client';

import {
  Box,
  VStack,
  Text,
  Link,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Users', href: '/users' },
];

export default  function Sidebar() {
  const pathname = usePathname();

  return (
    <Box
      w="220px"
      minH="100vh"
      bg="gray.800"
      color="white"
      p={4}
    >
      <Text fontSize="lg" fontWeight="bold" mb={6}>
        Admin Panel
      </Text>

      <VStack align="stretch" spacing={2}>
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              as={NextLink}
              key={item.href}
              href={item.href}
              p={2}
              borderRadius="md"
              bg={isActive ? 'gray.700' : 'transparent'}
              _hover={{ bg: 'gray.700' }}
            >
              {item.label}
            </Link>
          );
        })}
      </VStack>
    </Box>
  );
}
