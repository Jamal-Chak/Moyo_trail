import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

/**
 * Supplier Inventory Sync Webhook
 * Expected Body: { apiKey: string, updates: { sku: string, quantity: number }[] }
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { apiKey, updates } = body;

        // Simple API Key validation
        if (apiKey !== process.env.SUPPLIER_API_KEY) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        if (!updates || !Array.isArray(updates)) {
            return NextResponse.json({ error: 'Invalid updates format' }, { status: 400 });
        }

        const results = await Promise.all(
            updates.map(async (update) => {
                const product = await prisma.product.findFirst({
                    where: { sku: update.sku },
                    select: { id: true }
                });

                if (!product) return { sku: update.sku, status: 'not_found' };

                await prisma.inventory.update({
                    where: { productId: product.id },
                    data: { quantity: update.quantity }
                });

                return { sku: update.sku, status: 'updated' };
            })
        );

        return NextResponse.json({
            message: 'Inventory sync completed',
            results
        });
    } catch (error) {
        console.error('Inventory sync error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
