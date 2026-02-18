import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const authToken = request.cookies.get('auth-token')?.value;
  const isAuthenticated = Boolean(authToken);

  const { pathname } = request.nextUrl;

  // 🔒 Protect dashboard routes
  if (pathname.startsWith('/dashboard') && !isAuthenticated) {
    return NextResponse.redirect(
      new URL('/login', request.url)
    );
  }

  // 🔁 Prevent logged-in users from visiting login page
  if (pathname === '/login' && isAuthenticated) {
    return NextResponse.redirect(
      new URL('/dashboard', request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
};
