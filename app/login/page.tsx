// 'use client';

// import {
//   Box,
//   Button,
//   Flex,
//   Heading,
//   Input,
//   Stack,
//   Text,
//   useToast,
// } from '@chakra-ui/react';
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { loginUser } from '@/services/auth.service';
// import { useAuthStore } from '@/store/auth.store';

// export default function LoginPage() {
//   const router = useRouter();
//   const toast = useToast();
//   const { login } = useAuthStore(); 

//   const [username, setUsername] = useState('kminchelle');
//   const [password, setPassword] = useState('0lelplR');
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async () => {
//     try {
//       setLoading(true);
//       const data = await loginUser(username, password);

//       login(data, data.token);

//       toast({
//         title: 'Login successful',
//         description: `Welcome back, ${data.firstName}!`,
//         status: 'success',
//         duration: 2500,
//         isClosable: true,
//       });

//       router.push('/dashboard');
//     } catch (err: any) {
//       toast({
//         title: 'Login failed',
//         description: err.message || 'Invalid username or password',
//         status: 'error',
//         duration: 3000,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Flex minH="100vh" align="center" justify="center" bg="gray.50">
//       <Box
//         w="100%"
//         maxW="400px"
//         p={8}
//         bg="white"
//         borderRadius="lg"
//         boxShadow="md"
//       >
//         <Heading mb={2} size="lg" textAlign="center">
//           Sign in
//         </Heading>

//         <Text fontSize="sm" color="gray.500" textAlign="center" mb={6}>
//           Use credentials from DummyJSON for demo
//         </Text>

//         <Stack spacing={4}>
//           <Input
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//           />

//           <Input
//             placeholder="Password"
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <Button
//             colorScheme="blue"
//             isLoading={loading}
//             onClick={handleLogin}
//           >
//             Login
//           </Button>
//         </Stack>
//       </Box>
//     </Flex>
//   );
// }


'use client';

import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  Stack,
  Text,
  useToast,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginUser } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';

export default function LoginPage() {
  const router = useRouter();
  const toast = useToast();
  const login = useAuthStore((s) => s.login);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      // ✅ Fake Auth (هر چیزی قبول می‌شود)
      const { user, token } = await loginUser(username, password);

      login(user, token);

      toast({
        title: 'Login successful',
        description: `Welcome ${user.username}`,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });

      router.replace('/dashboard');
    } catch (error) {
      toast({
        title: 'Login failed',
        description: 'Something went wrong',
        status: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Flex minH="100vh" align="center" justify="center" bg="gray.50">
      <Box
        w="100%"
        maxW="400px"
        p={8}
        bg="white"
        borderRadius="lg"
        boxShadow="md"
      >
        <Heading mb={2} size="lg" textAlign="center">
          Sign in
        </Heading>

        <Text fontSize="sm" color="gray.500" textAlign="center" mb={6}>
          Demo login (any username / password)
        </Text>

        <Stack spacing={4}>
          <Input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            colorScheme="blue"
            isLoading={loading}
            onClick={handleSubmit}
          >
            Login
          </Button>
        </Stack>
      </Box>
    </Flex>
  );
}
