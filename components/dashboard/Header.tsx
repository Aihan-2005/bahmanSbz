'use client';

import {
  Box,
  Button,
  Flex,
  Text,
  Avatar,
} from '@chakra-ui/react';
import { useAuthStore } from '@/store/auth.store';
import { useRouter } from 'next/navigation';

export default  function Header() {
  const router = useRouter();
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
    >
      <Text fontWeight="bold">Dashboard</Text>

      <Flex align="center" gap={3}>
        <Text fontSize="sm">{user?.username}</Text>
        <Avatar size="sm" src={user?.image} />
        <Button size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </Flex>
    </Flex>
  );
}
