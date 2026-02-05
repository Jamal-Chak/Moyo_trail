import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyFlutterwavePayment } from '@/lib/services/payment';
import { InventoryService } from '@/lib/services/inventory';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status');
        const tx_ref = searchParams.get('tx_ref');
        const transaction_id = searchParams.get('transaction_id');

        if (status !== 'successful' || !transaction_id) {
            // Payment failed or cancelled
            return NextResponse.redirect(
                `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?payment=failed`
            );
        }

        // Verify payment with Flutterwave
        const verification = await verifyFlutterwavePayment(transaction_id);

        if (!verification.success || !verification.orderId) {
            return NextResponse.redirect(
                `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?payment=failed`
            );
        }

        // Fetch order with items to update inventory
        const order = await prisma.order.findUnique({
            where: { id: verification.orderId },
            include: { items: true }
        });

        if (order && order.paymentStatus !== 'COMPLETED') {
            // Finalize inventory deduction
            const orderItems = order.items
                .filter(item => item.productId !== null)
                .map(item => ({
                    productId: item.productId!,
                    quantity: item.quantity
                }));
            await InventoryService.completeInventoryDeduction(orderItems);
        }

        // Update order and payment status
        const payment = await prisma.payment.findFirst({
            where: { transactionId: transaction_id }
        });


        const updatePromises: any[] = [
            prisma.order.update({
                where: { id: verification.orderId },
                data: {
                    paymentStatus: 'COMPLETED',
                    status: 'PROCESSING',
                },
            })
        ];

        if (payment) {
            updatePromises.push(
                prisma.payment.update({
                    where: { id: payment.id },
                    data: {
                        status: 'COMPLETED',
                    },
                })
            );
        }

        await prisma.$transaction(updatePromises);

        // Redirect to order confirmation
        return NextResponse.redirect(
            `${process.env.NEXT_PUBLIC_SITE_URL}/order-confirmation/${verification.orderId}`
        );
    } catch (error) {
        console.error('Error processing payment callback:', error);
        return NextResponse.redirect(
            `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?payment=error`
        );
    }
}
