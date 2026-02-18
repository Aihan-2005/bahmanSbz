'use client';

import { Box, Heading, Text, Image, Spinner } from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
};

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const { data, isLoading, isError } = useQuery<Product>({
    queryKey: ['product', id],
    enabled: !!id,
    queryFn: async () => {
      const res = await fetch(
        `https://dummyjson.com/products/${id}`
      );
      if (!res.ok) throw new Error('Failed to fetch product');
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <Box textAlign="center" mt={20}>
        <Spinner />
      </Box>
    );
  }

  if (isError || !data) {
    return <Text>Failed to load product.</Text>;
  }

  return (
    <Box maxW="900px" mx="auto">
      <Heading mb={4}>{data.title}</Heading>

      <Image
        src={data.thumbnail}
        alt={data.title}
        maxW="320px"
        mb={6}
        borderRadius="lg"
      />

      <Text mb={4}>{data.description}</Text>

      <Text fontWeight="bold" fontSize="lg">
        Price: ${data.price}
      </Text>
    </Box>
  );
}
