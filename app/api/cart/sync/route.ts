import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/auth';

/**
 * Sync cart with database
 * POST /api/cart/sync
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { items, email } = body;
        const session = await getSession();
        const userId = session?.userId;

        if (!userId && !email) {
            return NextResponse.json({ success: true, message: 'No identifier provided, not syncing' });
        }

        // We use a combination of userId or email to find the cart
        const where = userId ? { userId } : { email };

        // Sync logic: upsert the cart and its items
        const cart = await (prisma as any).cart.upsert({
            where: userId ? { userId } : (email ? { email } : { id: 'none' }),
            create: {
                userId,
                email,
                items: {
                    create: items.map((item: any) => ({
                        productId: item.id,
                        quantity: item.quantity
                    }))
                }
            },
            update: {
                email: email || undefined,
                items: {
                    deleteMany: {},
                    create: items.map((item: any) => ({
                        productId: item.id,
                        quantity: item.quantity
                    }))
                }
            }
        });

        return NextResponse.json({ success: true, cartId: cart.id });

    } catch (error) {
        console.error('Cart sync error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
