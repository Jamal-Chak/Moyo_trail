import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { decrypt } from '@/lib/auth'

export async function middleware(request: NextRequest) {
    const cookie = request.cookies.get('session')
    let session = null

    if (cookie) {
        try {
            session = await decrypt(cookie.value)
        } catch (error) {
            // Invalid session
        }
    }

    const protectedRoutes = ['/account', '/admin', '/checkout']
    const isProtectedRoute = protectedRoutes.some(route =>
        request.nextUrl.pathname.startsWith(route)
    )

    if (isProtectedRoute && !session) {
        const loginUrl = new URL('/auth/login', request.url)
        loginUrl.searchParams.set('redirect', request.nextUrl.pathname)
        return NextResponse.redirect(loginUrl)
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
