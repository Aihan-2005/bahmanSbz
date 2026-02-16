'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Spinner,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Text,
  Flex,
} from '@chakra-ui/react';
import { useUsers } from '@/hooks/useUsers';

export default function UsersPage() {
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isLoading, isError, error, isFetching } = useUsers(page, limit);

  if (isLoading) {
    return (
      <Flex justify="center" mt="10">
        <Spinner size="lg" />
      </Flex>
    );
  }

  if (isError) {
    return (
      <Box textAlign="center" mt="10" color="red.500">
        Error: {(error as Error).message}
      </Box>
    );
  }

  const totalPages = Math.ceil((data?.total || 0) / limit);

  return (
    <Box p={4}>
      <Text fontSize="2xl" fontWeight="bold" mb={4}>
        Users
      </Text>

      <Table variant="simple" size="sm" borderWidth="1px" borderColor="gray.200">
        <Thead bg="gray.100">
          <Tr>
            <Th>ID</Th>
            <Th>Name</Th>
            <Th>Email</Th>
            <Th>Gender</Th>
          </Tr>
        </Thead>
        <Tbody>
          {data?.users?.map((user) => (
            <Tr key={user.id}>
              <Td>{user.id}</Td>
              <Td>{user.firstName} {user.lastName}</Td>
              <Td>{user.email}</Td>
              <Td>{user.gender}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>

      {/* Pagination */}
      <Flex mt={4} justify="space-between" align="center">
        <Button
          colorScheme="blue"
          isDisabled={page === 1}
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
        >
          Previous
        </Button>

        <Text>
          Page {page} of {totalPages}
        </Text>

        <Button
          colorScheme="blue"
          isDisabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </Button>
      </Flex>

      {isFetching && (
        <Text mt={2} fontSize="sm" color="gray.500">
          Updating data...
        </Text>
      )}
    </Box>
  );
}
