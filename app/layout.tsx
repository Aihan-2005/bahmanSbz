// import type { Metadata } from 'next';
// import './globals.css';
// import Providers from '@/app/providers';

// export const metadata: Metadata = {
//   title: 'Dashboard Project',
//   description: 'Admin Dashboard with Authentication',
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" dir="rtl">
//       <body>
//         <Providers>{children}</Providers>
//       </body>
//     </html>
//   );
// }

import Providers from './providers';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

