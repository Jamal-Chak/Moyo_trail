import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSession } from '@/lib/auth';

/**
 * Get all carts (abandoned cart view)
 * GET /api/admin/abandoned-carts
 */
export async function GET(request: NextRequest) {
    const session = await getSession();

    try {
        const carts = await prisma.cart.findMany({
            include: {
                user: {
                    select: {
                        name: true,
                        email: true
                    }
                },
                items: {
                    include: {
                        product: {
                            select: {
                                name: true,
                                price: true
                            }
                        }
                    }
                }
            },
            orderBy: { updatedAt: 'desc' }
        });

        // We filter out "active" carts or check for orders in the UI, 
        // but here we just return the full list for admin.
        return NextResponse.json(carts);
    } catch (error) {
        console.error('Error fetching abandoned carts:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
