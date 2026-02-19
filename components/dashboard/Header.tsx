'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': {
    title: 'Dashboard',
    subtitle: 'System overview & analytics',
  },
  '/dashboard/products': {
    title: 'Products',
    subtitle: 'Manage your inventory',
  },
  '/dashboard/games': {
    title: 'Games',
    subtitle: 'RAWG games management',
  },
};

function getMeta(pathname: string) {
  return (
    Object.entries(PAGE_META).find(([key]) => pathname.startsWith(key))?.[1] ??
    PAGE_META['/dashboard']
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const meta = getMeta(pathname);

  const handleLogout = () => {
    // پاک کردن cookie
    document.cookie = 'auth-token=;path=/;max-age=0';
    // پاک کردن Zustand store
    logout();
    router.replace('/login');
  };

  return (
    <header className="h-[72px] px-8 flex items-center justify-between sticky top-0 z-20 border-b border-white/5 bg-gray-950/80 backdrop-blur-xl">

      {/* LEFT — Page title */}
      <div className="flex flex-col gap-0.5">
        <h1
          className="text-xl font-extrabold tracking-tight leading-none"
          style={{
            background: 'linear-gradient(90deg, #a78bfa, #f472b6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {meta.title}
        </h1>
        <p className="text-xs text-gray-500 leading-none">{meta.subtitle}</p>
      </div>

      {/* RIGHT — User + Logout */}
      <div className="flex items-center gap-5">

        {/* User info */}
        <div className="flex items-center gap-3">
          <div className="relative">
            {user?.image ? (
              <img
                src={user.image}
                alt={user.username ?? 'Admin'}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-violet-500/40"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center text-white text-sm font-bold ring-2 ring-violet-500/40">
                {(user?.username ?? 'A')[0].toUpperCase()}
              </div>
            )}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-gray-950" />
          </div>

          <div className="flex flex-col gap-1 leading-none">
            <span className="text-sm font-semibold text-white">
              {user?.username ?? 'Admin'}
            </span>
            <span className="self-start text-[10px] font-semibold px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-400 border border-violet-500/20 tracking-wider">
              ADMIN
            </span>
          </div>
        </div>

        <div className="w-px h-8 bg-white/10" />

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{
            background: 'linear-gradient(90deg, #7c3aed, #ec4899)',
            boxShadow: '0 0 16px rgba(124,58,237,0.3)',
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
            />
          </svg>
          Logout
        </button>
      </div>
    </header>
  );
}
