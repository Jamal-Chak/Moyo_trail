import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { orderService } from '@/lib/services/order-service';
import { initializeFlutterwavePayment } from '@/lib/services/payment';

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();

        // Check if user is authenticated
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { items, address, shippingCost } = await request.json();

        // Validate input
        if (!items || items.length === 0) {
            return NextResponse.json(
                { error: 'No items in order' },
                { status: 400 }
            );
        }

        if (!address) {
            return NextResponse.json(
                { error: 'Shipping address is required' },
                { status: 400 }
            );
        }

        // Create order
        const order = await orderService.createOrder({
            userId: user.id,
            items,
            address,
            shippingCost: shippingCost || 0,
            tax: 0,
        });

        // Initialize Flutterwave payment
        const paymentResponse = await initializeFlutterwavePayment({
            orderId: order.id,
            amount: order.total,
            currency: order.currency,
            customerEmail: user.email!,
            customerName: user.user_metadata?.name || address.fullName,
            customerPhone: address.phone,
        });

        if (paymentResponse.status === 'error') {
            return NextResponse.json(
                { error: paymentResponse.message || 'Payment initialization failed' },
                { status: 500 }
            );
        }

        // Create payment record
        await orderService.createPayment({
            orderId: order.id,
            amount: order.total,
            currency: order.currency,
            status: 'PROCESSING',
            gateway: 'flutterwave',
            transactionId: paymentResponse.transactionId,
        });

        // Update order payment status
        await orderService.updateOrderStatus({
            orderId: order.id,
            status: 'PENDING',
            paymentStatus: 'PROCESSING',
            paymentIntentId: paymentResponse.transactionId,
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
