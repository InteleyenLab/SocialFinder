import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Protected paths that require authentication/valid role
const PROTECTED_ADMIN_ROUTES = ['/admin-demo'];
const PROTECTED_SELLER_ROUTES = ['/dashboard'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminRoute = PROTECTED_ADMIN_ROUTES.some(route => pathname.startsWith(route));
  const isSellerRoute = PROTECTED_SELLER_ROUTES.some(route => pathname.startsWith(route));

  if (!isAdminRoute && !isSellerRoute) {
    return NextResponse.next();
  }

  // Read session cookie
  const authCookie = request.cookies.get('sf_auth_session')?.value;
  const authRole = request.cookies.get('sf_auth_role')?.value;

  // In production, block demo admin completely if demo flag is not explicitly enabled
  if (process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ENABLE_DEMO !== 'true') {
    if (isAdminRoute) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('error', 'demo_disabled');
      return NextResponse.redirect(loginUrl);
    }
  }

  // Validate session presence
  if (!authCookie) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Validate role requirements
  if (isAdminRoute && authRole !== 'admin') {
    const forbiddenUrl = new URL('/login', request.url);
    forbiddenUrl.searchParams.set('error', 'unauthorized_admin');
    return NextResponse.redirect(forbiddenUrl);
  }

  if (isSellerRoute && authRole !== 'seller' && authRole !== 'admin') {
    const forbiddenUrl = new URL('/login', request.url);
    forbiddenUrl.searchParams.set('error', 'unauthorized_seller');
    return NextResponse.redirect(forbiddenUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin-demo/:path*', '/dashboard/:path*'],
};
