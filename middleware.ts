import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const session = request.cookies.get('session_user')
    const { pathname } = request.nextUrl

    // Identify public paths
    const isPublicPath = pathname === '/login' || pathname.startsWith('/_next') || pathname.startsWith('/static') || pathname === '/favicon.ico'

    if (!session && !isPublicPath) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    if (session && pathname === '/login') {
        return NextResponse.redirect(new URL('/', request.url))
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
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
}
