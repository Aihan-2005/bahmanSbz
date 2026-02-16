'use client';

import {
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Input,
  Select,
  Spinner,
  Flex,
  Button,
} from '@chakra-ui/react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

const LIMIT = 10;

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');

  const skip = (page - 1) * LIMIT;

  const { data, isLoading, isError } = useQuery({
    queryKey: ['products', page, category, search],
    queryFn: async () => {
      let url = `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`;

      if (search) {
        url = `https://dummyjson.com/products/search?q=${search}`;
      } else if (category) {
        url = `https://dummyjson.com/products/category/${category}`;
      }

      const res = await fetch(url);
      return res.json();
    },
    keepPreviousData: true,
  });

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () =>
      fetch('https://dummyjson.com/products/categories').then(res =>
        res.json()
      ),
  });

  if (isLoading) return <Spinner />;
  if (isError) return <div>Error loading products</div>;

  return (
    <Box>
      {/* Filters */}
      <Flex mb={4} gap={4}>
        <Input
          placeholder="Search products..."
          value={search}
          onChange={e => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />

        <Select
          placeholder="Category"
          value={category}
          onChange={e => {
            setPage(1);
            setCategory(e.target.value);
          }}
        >
          {categories?.map((cat: string) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Select>
      </Flex>

      {/* Table */}
      <Table variant="simple">
        <Thead>
          <Tr>
            <Th>Title</Th>
            <Th>Category</Th>
            <Th isNumeric>Price</Th>
            <Th>Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {data.products.map((product: any) => (
            <Tr key={product.id}>
              <Td>{product.title}</Td>
              <Td>{product.category}</Td>
              <Td isNumeric>${product.price}</Td>
              <Td>
                <Link href={`/dashboard/products/${product.id}`}>
                  View
                </Link>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>

      {/* Pagination */}
      <Flex mt={4} gap={2}>
        <Button
          onClick={() => setPage(p => Math.max(p - 1, 1))}
          isDisabled={page === 1}
        >
          Prev
        </Button>
        <Button onClick={() => setPage(p => p + 1)}>Next</Button>
      </Flex>
    </Box>
  );
}
