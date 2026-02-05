import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export type UserRole = 'USER' | 'ADMIN';

export interface AdminSession {
    userId: string;
    email: string;
    name: string | null;
    role: UserRole;
}

/**
 * Check if the current user has admin privileges
 * Returns the admin session if authorized, or null if not
 */
export async function requireAdmin(): Promise<AdminSession | null> {
    const session = await getSession();

    if (!session?.user?.email) {
        return null;
    }

    const user = await (prisma as any).user.findUnique({
        where: { email: session.user.email },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
        }
    });

    if (!user || user.role !== 'ADMIN') {
        return null;
    }

    return {
        userId: user.id,
        email: user.email,
        name: user.name,
        role: user.role as UserRole,
    };
}

/**
 * Helper to return unauthorized response
 */
export function unauthorizedResponse(message: string = 'Unauthorized: Admin access required') {
    return NextResponse.json({ error: message }, { status: 403 });
}

/**
 * Wrapper for admin-only API routes
 * Usage: export const GET = withAdminAuth(async (req, admin) => { ... });
 */
export function withAdminAuth<T>(
    handler: (req: Request, admin: AdminSession) => Promise<NextResponse<T>>
) {
    return async (req: Request) => {
        const admin = await requireAdmin();

        if (!admin) {
            return unauthorizedResponse();
        }

        return handler(req, admin);
    };
}
