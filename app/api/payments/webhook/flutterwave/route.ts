import { NextRequest, NextResponse } from 'next/server';
import { orderService } from '@/lib/services/order-service';
import { emailService } from '@/lib/services/email-service';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Verify webhook signature
        const secretHash = process.env.FLUTTERWAVE_SECRET_KEY;
        const signature = request.headers.get('verif-hash');

        if (!signature || signature !== secretHash) {
            return NextResponse.json(
                { error: 'Invalid signature' },
                { status: 401 }
            );
        }

        const { event, data } = body;

        // Handle successful payment
        if (event === 'charge.completed' && data.status === 'successful') {
            const orderId = data.meta?.orderId;
            const transactionId = data.flw_ref;

            if (!orderId) {
                console.error('No orderId in webhook data');
                return NextResponse.json({ status: 'ignored' });
            }

            // Update payment status
            await orderService.updatePayment(orderId, {
                status: 'COMPLETED',
                transactionId,
                metadata: data,
            });

            // Update order status
            await orderService.updateOrderStatus({
                orderId,
                status: 'PROCESSING',
                paymentStatus: 'COMPLETED',
            });

            // Confirm inventory (move from reserved to sold)
            await orderService.confirmInventory(orderId);

            // Get full order details for email
            const order = await orderService.getOrder(orderId);

            if (order) {
                // Send order confirmation email
                await emailService.sendOrderConfirmation({
                    orderNumber: order.id.slice(0, 8),
                    customerName: order.user.name || order.address.fullName,
                    customerEmail: order.user.email,
                    items: order.items.map((item) => ({
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price,
                        image: item.image || undefined,
                    })),
                    subtotal: order.subtotal,
                    shipping: order.shippingCost,
                    total: order.total,
                    currency: order.currency,
                    shippingAddress: {
                        fullName: order.address.fullName,
                        addressLine1: order.address.addressLine1,
                        addressLine2: order.address.addressLine2 || undefined,
                        city: order.address.city,
                        postalCode: order.address.postalCode,
                        country: order.address.country,
                    },
                });
            }

            console.log(`Order ${orderId} payment completed via webhook`);
        } else if (event === 'charge.failed') {
            // Handle failed payment
            const orderId = data.meta?.orderId;
            const transactionId = data.flw_ref;

            if (orderId) {
                await orderService.updatePayment(orderId, {
                    status: 'FAILED',
                    transactionId,
                    metadata: data,
                });

                await orderService.updateOrderStatus({
                    orderId,
                    status: 'CANCELLED',
                    paymentStatus: 'FAILED',
                });

                console.log(`Order ${orderId} payment failed via webhook`);
            }
        }

        return NextResponse.json({ status: 'success' });
    } catch (error) {
        console.error('Webhook error:', error);
        return NextResponse.json(
            { error: 'Webhook processing failed' },
            { status: 500 }
        );
    }
}
