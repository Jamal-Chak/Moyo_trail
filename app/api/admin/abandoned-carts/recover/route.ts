import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { sendEmail, generateAbandonedCartEmail } from '@/lib/services/email';

/**
 * Send recovery email for an abandoned cart
 * POST /api/admin/abandoned-carts/recover
 */
export async function POST(request: NextRequest) {
    const session = await getSession();
    // In production, check for admin role

    try {
        const { cartId } = await request.json();

        if (!cartId) {
            return NextResponse.json({ error: 'Cart ID is required' }, { status: 400 });
        }

        // Fetch cart with items and user info
        const cart = await (prisma as any).cart.findUnique({
            where: { id: cartId },
            include: {
                user: true,
                items: {
                    include: {
                        product: true
                    }
                }
            }
        });

        if (!cart) {
            return NextResponse.json({ error: 'Cart not found' }, { status: 404 });
        }

        const emailTo = cart.user?.email || cart.email;

        if (!emailTo) {
            return NextResponse.json({ error: 'No email address found for this cart' }, { status: 400 });
        }

        // Generate email content
        const html = generateAbandonedCartEmail(cart);

        // Send email
        await sendEmail({
            to: emailTo,
            subject: 'Adventure awaits: Your MOYO Trail gear is waiting!',
            html
        });

        return NextResponse.json({ success: true, message: 'Recovery email sent' });

    } catch (error) {
        console.error('Recovery error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
