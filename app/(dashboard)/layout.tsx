// // 'use client';

// // import { ReactNode } from 'react';
// // import { Flex, Box } from '@chakra-ui/react';

// // import AuthGuard from '@/components/auth/AuthGuard';
// // import Sidebar from '@/components/dashboard/Sidebar';
// // import Header from '@/components/dashboard/Header';

// // export default function DashboardLayout({
// //   children,
// // }: {
// //   children: ReactNode;
// // }) {
// //   return (
// //     <AuthGuard>
// //       <Flex direction="column" minH="100vh" bg="gray.50">
// //         {/* Header */}
// //         <Header />

// //         {/* Sidebar + Main */}
// //         <Flex flex="1" overflow="hidden">
// //           <Box
// //             w="250px"
// //             bg="white"
// //             borderRight="1px solid"
// //             borderColor="gray.200"
// //           >
// //             <Sidebar />
// //           </Box>

// //           <Box
// //             as="main"
// //             flex="1"
// //             p={6}
// //             overflowY="auto"
// //             bg="gray.50"
// //           >
// //             {children}
// //           </Box>
// //         </Flex>
// //       </Flex>
// //     </AuthGuard>
// //   );
// // }


// 'use client';

// import { ReactNode } from 'react';

// import AuthGuard from '@/components/auth/AuthGuard';
// import Sidebar from '@/components/dashboard/Sidebar';
// import Header from '@/components/dashboard/Header';

// export default function DashboardLayout({
//   children,
// }: {
//   children: ReactNode;
// }) {
//   return (
//     <AuthGuard>
//       <div className="flex flex-col min-h-screen bg-gray-950">
//         <Header />
//         <div className="flex flex-1 overflow-hidden">
//           <Sidebar />
//           <main className="flex-1 p-6 overflow-y-auto bg-gray-950">
//             {children}
//           </main>
//         </div>
//       </div>
//     </AuthGuard>
//   );
// }

'use client';

import { ReactNode } from 'react';

import AuthGuard from '@/components/auth/AuthGuard';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-gray-950">
        <Sidebar />

        <div className="flex flex-col flex-1">
          <Header />

          <main className="flex-1 overflow-y-auto p-6">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
