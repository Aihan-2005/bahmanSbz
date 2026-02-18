// 'use client';

// import {
//   Box,
//   Table,
//   Thead,
//   Tbody,
//   Tr,
//   Th,
//   Td,
//   Input,
//   Select,
//   Spinner,
//   Flex,
//   Button,
//   Text,
// } from '@chakra-ui/react';
// import Link from 'next/link';
// import { useQuery } from '@tanstack/react-query';
// import { useState } from 'react';

// const LIMIT = 10;

// type Product = {
//   id: number;
//   title: string;
//   category: string;
//   price: number;
// };

// type Category = {
//   slug: string;
//   name: string;
//   url: string;
// };

// export default function ProductsPage() {
//   const [page, setPage] = useState(1);
//   const [category, setCategory] = useState('');
//   const [search, setSearch] = useState('');

//   const skip = (page - 1) * LIMIT;

//   /* ---------------- Products ---------------- */
//   const {
//     data: productsData,
//     isLoading,
//     isError,
//   } = useQuery({
//     queryKey: ['products', page, category, search],
//     queryFn: async () => {
//       let url = `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`;

//       if (search) {
//         url = `https://dummyjson.com/products/search?q=${search}`;
//       } else if (category) {
//         url = `https://dummyjson.com/products/category/${category}`;
//       }

//       const res = await fetch(url);
//       if (!res.ok) throw new Error('Failed to fetch products');
//       return res.json();
//     },
//     keepPreviousData: true,
//   });

//   /* ---------------- Categories ---------------- */
//   const { data: categories, isLoading: isCategoriesLoading } =
//     useQuery<Category[]>({
//       queryKey: ['categories'],
//       queryFn: async () => {
//         const res = await fetch(
//           'https://dummyjson.com/products/categories'
//         );
//         if (!res.ok)
//           throw new Error('Failed to fetch categories');
//         return res.json();
//       },
//     });

//   if (isLoading) {
//     return (
//       <Box textAlign="center" mt={20}>
//         <Spinner />
//       </Box>
//     );
//   }

//   if (isError || !productsData) {
//     return <Text>Error loading products</Text>;
//   }

//   return (
//     <Box>
//       {/* Filters */}
//       <Flex mb={6} gap={4}>
//         <Input
//           placeholder="Search products..."
//           value={search}
//           onChange={e => {
//             setPage(1);
//             setSearch(e.target.value);
//           }}
//         />

//         <Select
//           placeholder={
//             isCategoriesLoading
//               ? 'Loading categories...'
//               : 'Category'
//           }
//           value={category}
//           onChange={e => {
//             setPage(1);
//             setCategory(e.target.value);
//           }}
//         >
//           {categories?.map(cat => (
//             <option key={cat.slug} value={cat.slug}>
//               {cat.name}
//             </option>
//           ))}
//         </Select>
//       </Flex>

//       {/* Table */}
//       <Box
//         borderRadius="lg"
//         overflow="hidden"
//         style={{
//           border: '1px solid rgba(0,0,0,0.08)',
//           backgroundColor: 'white',
//         }}
//       >
//         <Table>
//           <Thead>
//             <Tr>
//               <Th>Title</Th>
//               <Th>Category</Th>
//               <Th isNumeric>Price</Th>
//               <Th>Actions</Th>
//             </Tr>
//           </Thead>
//           <Tbody>
//             {productsData.products.map(
//               (product: Product) => (
//                 <Tr key={product.id}>
//                   <Td>{product.title}</Td>
//                   <Td>{product.category}</Td>
//                   <Td isNumeric>${product.price}</Td>
//                   <Td>
//                     <Link
//                       href={`/dashboard/products/${product.id}`}
//                     >
//                       View
//                     </Link>
//                   </Td>
//                 </Tr>
//               )
//             )}
//           </Tbody>
//         </Table>
//       </Box>

//       {/* Pagination */}
//       <Flex mt={6} gap={3}>
//         <Button
//           onClick={() =>
//             setPage(p => Math.max(p - 1, 1))
//           }
//           isDisabled={page === 1}
//         >
//           Prev
//         </Button>
//         <Button onClick={() => setPage(p => p + 1)}>
//           Next
//         </Button>
//       </Flex>
//     </Box>
//   );
// }




'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

const LIMIT = 10;

type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
};

type Category = {
  slug: string;
  name: string;
  url: string;
};

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');

  const skip = (page - 1) * LIMIT;

  const {
    data: productsData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['products', page, category, search],
    queryFn: async () => {
      let url = `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`;
      if (search) url = `https://dummyjson.com/products/search?q=${search}`;
      else if (category) url = `https://dummyjson.com/products/category/${category}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch products');
      return res.json();
    },
  });

  const { data: categories, isLoading: isCategoriesLoading } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await fetch('https://dummyjson.com/products/categories');
      if (!res.ok) throw new Error('Failed to fetch categories');
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (isError || !productsData) {
    return (
      <div className="text-red-400 text-center mt-20 text-sm">
        ❌ Error loading products
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Products</h1>
        <p className="text-sm text-gray-400 mt-1">Manage your product inventory</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => { setPage(1); setSearch(e.target.value); }}
          className="flex-1 px-4 py-2.5 rounded-xl bg-gray-800/60 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-violet-500 transition-colors"
        />
        <select
          value={category}
          onChange={e => { setPage(1); setCategory(e.target.value); }}
          className="flex-1 px-4 py-2.5 rounded-xl bg-gray-800/60 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 transition-colors appearance-none cursor-pointer"
        >
          <option value="">{isCategoriesLoading ? 'Loading...' : 'All Categories'}</option>
          {categories?.map(cat => (
            <option key={cat.slug} value={cat.slug}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-white/10 overflow-hidden bg-gray-900/60 backdrop-blur-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-gray-800/50">
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Title</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
              <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Price</th>
              <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {productsData.products.map((product: Product) => (
              <tr
                key={product.id}
                className="hover:bg-white/5 transition-colors group"
              >
                <td className="px-5 py-4 text-white font-medium">{product.title}</td>
                <td className="px-5 py-4">
                  <span className="px-2.5 py-1 rounded-lg text-xs bg-violet-900/40 text-violet-300 border border-violet-700/30 capitalize">
                    {product.category}
                  </span>
                </td>
                <td className="px-5 py-4 text-right text-green-400 font-semibold">
                  ${product.price}
                </td>
                <td className="px-5 py-4 text-center">
                  <Link
                    href={`/dashboard/products/${product.id}`}
                    className="px-3 py-1.5 rounded-lg text-xs bg-gray-700/60 text-gray-300 hover:bg-violet-600 hover:text-white border border-white/10 hover:border-violet-500 transition-all"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs text-gray-500">Page {page}</span>
        <div className="flex gap-2">
          <button
            onClick={() => setPage(p => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-xl text-sm bg-gray-800/60 border border-white/10 text-gray-300 hover:bg-gray-700 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            ← Prev
          </button>
          <button
            onClick={() => setPage(p => p + 1)}
            disabled={productsData.products.length < LIMIT}
            className="px-4 py-2 rounded-xl text-sm bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
