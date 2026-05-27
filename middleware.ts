import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Get token from cookies or headers
  const token = request.cookies.get('auth-token')?.value || 
                request.headers.get('authorization')?.replace('Bearer ', '')
  
  // Get user role from cookies or headers (you might store this after login)
  const userRole = request.cookies.get('user-role')?.value

  // Public routes that don't require authentication
  const publicRoutes = [
    '/',
    '/businesses',
    '/businesses/[slug]',
    '/contact',
    '/login',
    '/signup',
    '/forgot-password',
    '/reset-password'
  ]

  // Auth routes that should redirect authenticated users away
  const authRoutes = ['/login', '/signup', '/forgot-password', '/reset-password']

  // Check if current path is public
  const isPublicRoute = publicRoutes.some(route => {
    // Convert dynamic routes to regex patterns
    const routePattern = route.replace(/\[.*?\]/g, '[^/]+')
    const regex = new RegExp(`^${routePattern}$`)
    return regex.test(pathname)
  })

  // Check if current path is auth route
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route))

  // If trying to access protected routes without token, redirect to login
  if (!isPublicRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // If authenticated user tries to access auth routes, redirect to appropriate dashboard
  if (token && isAuthRoute) {
    if (userRole === 'owner') {
      return NextResponse.redirect(new URL('/owner/dashboard', request.url))
    } else if (userRole === 'customer') {
      return NextResponse.redirect(new URL('/customer/reservations', request.url))
    } else {
      return NextResponse.redirect(new URL('/shared/profile', request.url))
    }
  }

  // Role-based route protection
  if (token) {
    // Customer routes protection
    if (pathname.startsWith('/customer') && userRole !== 'customer') {
      return NextResponse.redirect(new URL('/owner/dashboard', request.url))
    }

    // Owner routes protection
    if (pathname.startsWith('/owner') && userRole !== 'owner') {
      return NextResponse.redirect(new URL('/customer/reservations', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}
