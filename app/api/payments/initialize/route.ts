import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { initializeFlutterwavePayment } from '@/lib/services/payment';

export async function POST(request: NextRequest) {
    try {
        const { orderId } = await request.json();

        if (!orderId) {
            return NextResponse.json(
                { error: 'Order ID is required' },
                { status: 400 }
            );
        }

        // Fetch order details
        const order = await prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true, address: true }
        });

        if (!order) {
            return NextResponse.json(
                { error: 'Order not found' },
                { status: 404 }
            );
        }

        // Initialize Flutterwave payment
        const paymentResponse = await initializeFlutterwavePayment({
            orderId: order.id,
            amount: order.total,
            currency: order.currency,
            customerEmail: order.user?.email || 'guest@example.com',
            customerName: order.address?.fullName || 'Guest Customer',
            customerPhone: order.address?.phone,
        });

        if (paymentResponse.status === 'error') {
            return NextResponse.json(
                { error: paymentResponse.message || 'Payment initialization failed' },
                { status: 500 }
            );
        }

        // Create payment record
        await prisma.payment.create({
            data: {
                orderId: order.id,
                amount: order.total,
                currency: order.currency,
                status: 'PROCESSING',
                gateway: 'flutterwave',
                transactionId: paymentResponse.transactionId,
            }
        });

        // Update order payment status
        await prisma.order.update({
            where: { id: order.id },
            data: {
                paymentStatus: 'PROCESSING',
                paymentIntentId: paymentResponse.transactionId,
            }
        });

        return NextResponse.json({
            orderId: order.id,
            paymentUrl: paymentResponse.paymentUrl,
            transactionId: paymentResponse.transactionId,
        });
    } catch (error: any) {
        console.error('Error initializing payment:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to initialize payment' },
            { status: 500 }
        );
    }
}
