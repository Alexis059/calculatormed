import { auth } from '@/auth';

const publicPaths = ['/login', '/register'];

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isPublic = publicPaths.some((p) => pathname.startsWith(p));

  if (isPublic) {
    if (req.auth) {
      return Response.redirect(new URL('/', req.url));
    }
    return;
  }

  if (!req.auth) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return Response.redirect(loginUrl);
  }

  if (pathname.startsWith('/admin')) {
    if (req.auth.user?.role !== 'ADMIN') {
      return Response.redirect(new URL('/', req.url));
    }
  }

  return;
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
