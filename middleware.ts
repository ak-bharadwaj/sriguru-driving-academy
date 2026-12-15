import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

const PUBLIC_FREE_PRACTICE_ROUTES = [
  '/student/rto',
  '/student/learn',
  '/student/flashcards',
  '/api/student/learning-cards',
]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Free public study/simulator routes advertised as "No login needed"
  if (PUBLIC_FREE_PRACTICE_ROUTES.some((route) => pathname === route || pathname.startsWith(route + '/'))) {
    return NextResponse.next()
  }

  const isSecure = process.env.NODE_ENV === 'production'
  const token = await getToken({ 
    req: request, 
    secret: process.env.NEXTAUTH_SECRET || 'srigurusecretkey1234567890',
    secureCookie: isSecure
  })

  if (pathname === '/login') {
    const targetUrl = new URL('/admin-portal-login', request.url)
    request.nextUrl.searchParams.forEach((value, key) => {
      targetUrl.searchParams.set(key, value)
    })
    return NextResponse.redirect(targetUrl)
  }

  // If there's no token, redirect to login
  if (!token) {
    if (pathname.startsWith('/api/')) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const loginUrl = new URL('/admin-portal-login', request.url)
    // Save the original intended destination
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  const role = (token.role as string) || 'STUDENT'

  // Enforce role authorization for pages & APIs
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin') || pathname.startsWith('/slots')) {
    if (role !== 'ADMIN') {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }
  }

  if (pathname.startsWith('/student') || pathname.startsWith('/api/student')) {
    if (role !== 'STUDENT' && role !== 'ADMIN') {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }
  }

  // Redirect root role paths to their respective dashboards
  if (pathname === '/admin') {
    return NextResponse.redirect(new URL('/admin/bookings', request.url))
  }
  if (pathname === '/student') {
    return NextResponse.redirect(new URL('/student/dashboard', request.url))
  }

  return NextResponse.next()
}

// Map the routes that must trigger this middleware
export const config = {
  matcher: [
    '/student/:path*',
    '/admin/:path*',
    '/slots/:path*',
    '/api/student/:path*',
    '/api/admin/:path*',
    '/dashboard'
  ]
}
