'use client';

import {
  Box,
  SimpleGrid,
  Select,
  Spinner,
  Image,
  Text,
  Heading,
  Flex,
  Button,
} from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';

const PAGE_SIZE = 12;
const API_KEY = process.env.NEXT_PUBLIC_RAWG_API_KEY;

export default function GamesPage() {
  const [page, setPage] = useState(1);
  const [genre, setGenre] = useState('');
  const [platform, setPlatform] = useState('');
  const [rating, setRating] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['games', page, genre, platform, rating],
    queryFn: async () => {
      const params = new URLSearchParams({
        key: API_KEY!,
        page: String(page),
        page_size: String(PAGE_SIZE),
      });

      if (genre) params.append('genres', genre);
      if (platform) params.append('platforms', platform);
      if (rating) params.append('metacritic', rating);

      const res = await fetch(
        `https://api.rawg.io/api/games?${params.toString()}`
      );
      return res.json();
    },
    keepPreviousData: true,
  });

  if (isLoading) return <Spinner />;

  return (
    <Box>
      <Heading mb={4}>Games</Heading>

      {/* Filters */}
      <Flex gap={4} mb={6}>
        <Select placeholder="Genre" onChange={e => setGenre(e.target.value)}>
          <option value="action">Action</option>
          <option value="strategy">Strategy</option>
          <option value="rpg">RPG</option>
        </Select>

        <Select placeholder="Platform" onChange={e => setPlatform(e.target.value)}>
          <option value="4">PC</option>
          <option value="18">PlayStation</option>
          <option value="1">Xbox</option>
        </Select>

        <Select placeholder="Rating" onChange={e => setRating(e.target.value)}>
          <option value="80,100">80+</option>
          <option value="60,79">60+</option>
        </Select>
      </Flex>

      {/* Games Grid */}
      <SimpleGrid columns={[1, 2, 3, 4]} spacing={6}>
        {data.results.map((game: any) => (
          <Box key={game.id} borderWidth="1px" borderRadius="lg" overflow="hidden">
            <Image src={game.background_image} />
            <Box p={4}>
              <Link href={`/games/${game.slug}`}>
                <Heading size="md">{game.name}</Heading>
              </Link>
              <Text mt={2}>Rating: {game.metacritic}</Text>
            </Box>
          </Box>
        ))}
      </SimpleGrid>

      {/* Pagination */}
      <Flex mt={6} gap={2}>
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
