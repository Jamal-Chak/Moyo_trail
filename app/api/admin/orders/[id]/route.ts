import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { prisma } from '@/lib/db';
import { sendEmail, generateOrderConfirmationEmail, generateOutForDeliveryEmail } from '@/lib/services/email';

interface RouteParams {
    params: Promise<{ id: string }>;
}

// GET - Fetch single order
export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await params;

        const order = await prisma.order.findUnique({
            where: { id },
            include: {
                items: true,
                address: true,
                user: { select: { name: true, email: true } },
                payment: true,
            },
        });

        if (!order) {
            return NextResponse.json({ error: 'Order not found' }, { status: 404 });
        }

        return NextResponse.json({ order });
    } catch (error) {
        console.error('Error fetching order:', error);
        return NextResponse.json({ error: 'Failed to fetch order' }, { status: 500 });
    }
}

// PATCH - Update order status
export async function PATCH(request: NextRequest, { params }: RouteParams) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await params;
        const body = await request.json();
        const { status, paymentStatus, notes } = body;

        // Validate status values
        const validStatuses = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'];
        const validPaymentStatuses = ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'REFUNDED'];

        if (status && !validStatuses.includes(status)) {
            return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
        }

        if (paymentStatus && !validPaymentStatuses.includes(paymentStatus)) {
            return NextResponse.json({ error: 'Invalid payment status' }, { status: 400 });
        }

        const updateData: any = {};
        if (status) updateData.status = status;
        if (paymentStatus) updateData.paymentStatus = paymentStatus;
        if (notes !== undefined) updateData.notes = notes;

        const order = await prisma.order.update({
            where: { id },
            data: updateData,
            include: {
                items: true,
                address: true,
                user: { select: { name: true, email: true } },
            },
        });

        // Trigger Emails based on status changes
        if (paymentStatus === 'COMPLETED' && order.user?.email) {
            const emailHtml = generateOrderConfirmationEmail(order);
            await sendEmail({
                to: order.user.email,
                subject: `Order Confirmed - MOYO Trail #${order.id.slice(0, 8).toUpperCase()}`,
                html: emailHtml
            });
        }

        if (status === 'SHIPPED' && order.user?.email) {
            const emailHtml = generateOutForDeliveryEmail(order);
            await sendEmail({
                to: order.user.email,
                subject: `Your Gear is on the Way! - MOYO Trail #${order.id.slice(0, 8).toUpperCase()}`,
                html: emailHtml
            });
        }

        return NextResponse.json({ order });
    } catch (error) {
        console.error('Error updating order:', error);
        return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
    }
}
