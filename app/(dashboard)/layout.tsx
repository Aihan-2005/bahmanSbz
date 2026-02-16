// 'use client';

// import { ReactNode } from 'react';
// import { Flex, Box } from '@chakra-ui/react';
// import { ChakraProvider } from '@chakra-ui/react';

// import QueryProvider from '../providers';
// import AuthGuard from '@/components/auth/AuthGuard';
// import Sidebar from '@/components/dashboard/Sidebar';
// import Header from '@/components/dashboard/Header';

// export default function DashboardLayout({
//   children,
// }: {
//   children: ReactNode;
// }) {
//   return (
//     <ChakraProvider>
//       <AuthGuard>
//         <QueryProvider>
//           {/* Root layout */}
//           <Flex direction="column" minH="100vh" bg="gray.50">
//             {/* Header */}
//             <Header />

//             {/* Sidebar + Main */}
//             <Flex flex="1" overflow="hidden">
//               {/* Sidebar */}
//               <Box
//                 w="250px"
//                 bg="white"
//                 borderRight="1px solid"
//                 borderColor="gray.200"
//               >
//                 <Sidebar />
//               </Box>

//               {/* Main content */}
//               <Box
//                 as="main"
//                 flex="1"
//                 p={6}
//                 overflowY="auto"
//                 bg="gray.50"
//               >
//                 {children}
//               </Box>
//             </Flex>
//           </Flex>
//         </QueryProvider>
//       </AuthGuard>
//     </ChakraProvider>
//   );
// }

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-layout">
      {/* Header */}
      {/* Sidebar */}
      <main>{children}</main>
    </div>
  );
}
