import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyFlutterwavePayment } from '@/lib/services/payment';

export async function POST(request: NextRequest) {
    try {
        const signature = request.headers.get('verif-hash');

        // If you have a webhook secret, verify it here
        const secretHash = process.env.FLUTTERWAVE_SECRET_HASH;
        if (secretHash && signature !== secretHash) {
            return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
        }

        const body = await request.json();

        // Handle different event types
        if (body.event === 'charge.completed' && body.data.status === 'successful') {
            const transactionId = body.data.id;
            const txRef = body.data.tx_ref; // MOYO-{orderId}-{timestamp}

            // Extract orderId from txRef
            const orderIdMatch = txRef.match(/MOYO-(.+)-\d+/);
            if (!orderIdMatch) {
                console.error('Invalid txRef format:', txRef);
                return NextResponse.json({ status: 'ignored' });
            }

            const orderId = orderIdMatch[1];

            // Verify payment with Flutterwave to be safe
            const verification = await verifyFlutterwavePayment(transactionId.toString());

            if (verification.success && verification.amount) {
                // Update order status
                await prisma.order.update({
                    where: { id: orderId },
                    data: {
                        paymentStatus: 'COMPLETED',
                        status: 'PROCESSING', // Move from PENDING to PROCESSING
                        payment: {
                            upsert: {
                                create: {
                                    gateway: 'flutterwave',
                                    transactionId: transactionId.toString(),
                                    amount: verification.amount,
                                    currency: verification.currency || 'ZAR',
                                    status: 'COMPLETED',
                                },
                                update: {
                                    status: 'COMPLETED',
                                    transactionId: transactionId.toString(),
                                },
                            },
                        },
                    },
                });

                return NextResponse.json({ status: 'success' });
            }
        }

        return NextResponse.json({ status: 'ignored' });
    } catch (error) {
        console.error('Webhook processing error:', error);
        return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
    }
}
