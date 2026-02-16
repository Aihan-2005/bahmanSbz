'use client';

import { Box, Heading, Text, Image, Spinner } from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';

const API_KEY = process.env.NEXT_PUBLIC_RAWG_API_KEY;

export default function GameDetailPage({ params }: any) {
  const { data, isLoading } = useQuery({
    queryKey: ['game', params.slug],
    queryFn: async () =>
      fetch(
        `https://api.rawg.io/api/games/${params.slug}?key=${API_KEY}`
      ).then(res => res.json()),
  });

  if (isLoading) return <Spinner />;

  return (
    <Box>
      <Heading>{data.name}</Heading>
      <Image src={data.background_image} my={4} />
      <Text dangerouslySetInnerHTML={{ __html: data.description }} />
      <Text mt={4}>Rating: {data.metacritic}</Text>
      <Text>Released: {data.released}</Text>
    </Box>
  );
}
