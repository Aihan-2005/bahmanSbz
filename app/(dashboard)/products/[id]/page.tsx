'use client';

import { Box, Heading, Text, Image, Spinner } from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';

export default function ProductDetailPage({ params }: any) {
  const { data, isLoading } = useQuery({
    queryKey: ['product', params.id],
    queryFn: async () =>
      fetch(`https://dummyjson.com/products/${params.id}`).then(res =>
        res.json()
      ),
  });

  if (isLoading) return <Spinner />;

  return (
    <Box>
      <Heading>{data.title}</Heading>
      <Image src={data.thumbnail} maxW="300px" my={4} />
      <Text>{data.description}</Text>
      <Text fontWeight="bold" mt={2}>
        Price: ${data.price}
      </Text>
    </Box>
  );
}
