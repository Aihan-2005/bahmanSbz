import { Box, Heading, Text } from '@chakra-ui/react';

export default function DashboardPage() {
  return (
    <Box>
      <Heading size="lg" mb={1}>
        Welcome back
      </Heading>

      <Text fontSize="sm" color="gray.500" mb={6}>
        Here’s what’s happening in your dashboard today
      </Text>

      <Box
        p={6}
        borderRadius="lg"
        bg="gray.50"
        border="1px solid"
        borderColor="gray.200"
      >
        <Text fontWeight="medium">
        Users, products and games are ready to manage.
        </Text>
      </Box>
    </Box>
  );
}
