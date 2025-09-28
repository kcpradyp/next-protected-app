import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

function verifyToken(token: string): boolean {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    
    const payload = JSON.parse(atob(parts[1]));
    const now = Math.floor(Date.now() / 1000);
    
    if (payload.exp && payload.exp < now) {
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error verifying token:', error);
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const protectedRoutes = ['/admin', '/game']
  const profileRequiredRoutes = ['/admin', '/game', '/']
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  )
  const isProfileRequiredRoute = profileRequiredRoutes.some(route => 
    pathname.startsWith(route)
  )
  
  const tokenFromCookie = request.cookies.get('authToken')?.value;
  const tokenFromHeader = request.headers.get('authorization')?.replace('Bearer ', '');
  const tokenFromQuery = request.nextUrl.searchParams.get('token');
  
  const hasValidToken = (tokenFromCookie && verifyToken(tokenFromCookie)) ||
                       (tokenFromHeader && verifyToken(tokenFromHeader)) ||
                       (tokenFromQuery && verifyToken(tokenFromQuery));

  if (isProtectedRoute && !hasValidToken) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (hasValidToken && isProfileRequiredRoute && pathname !== '/profile') {
    try {
      const profileResponse = await fetch(new URL('/api/profile', request.url), {
        headers: {
          'Cookie': request.headers.get('cookie') || '',
        },
      });

      if (profileResponse.status === 404) {
        return NextResponse.redirect(new URL('/profile', request.url))
      }
    } catch (error) {
      console.error('Error checking profile in middleware:', error);
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}