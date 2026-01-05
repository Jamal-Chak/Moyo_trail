import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { calculateShipping } from '@/lib/utils/shipping';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {
            items, // Array of { productId, quantity }
            shippingAddress,
            email,
        } = body;

        // Validate items
        if (!items || items.length === 0) {
            return NextResponse.json(
                { error: 'Cart is empty' },
                { status: 400 }
            );
        }

        // Get products and calculate totals
        let subtotal = 0;
        const orderItems = [];

        for (const item of items) {
            const product = await prisma.product.findUnique({
                where: { id: item.productId },
                include: { inventory: true },
            });

            if (!product) {
                return NextResponse.json(
                    { error: `Product not found: ${item.productId}` },
                    { status: 404 }
                );
            }

            if (!product.inStock || (product.inventory && product.inventory.quantity < item.quantity)) {
                return NextResponse.json(
                    { error: `Product out of stock: ${product.name}` },
                    { status: 400 }
                );
            }

            const itemTotal = product.price * item.quantity;
            subtotal += itemTotal;

            orderItems.push({
                productId: product.id,
                quantity: item.quantity,
                price: product.price,
                name: product.name,
                image: product.images[0],
            });
        }

        // Calculate shipping
        const shippingCost = calculateShipping(shippingAddress.country);
        const total = subtotal + shippingCost;

        // Create or get user (simplified - in production use proper auth)
        let user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            user = await prisma.user.create({
                data: {
                    email,
                    name: `${shippingAddress.firstName} ${shippingAddress.lastName}`,
                },
            });
        }

        // Create address
        const address = await prisma.address.create({
            data: {
                userId: user.id,
                fullName: `${shippingAddress.firstName} ${shippingAddress.lastName}`,
                phone: shippingAddress.phone,
                addressLine1: shippingAddress.address,
                city: shippingAddress.city,
                postalCode: shippingAddress.postalCode,
                country: shippingAddress.country,
            },
        });

        // Create order
        const order = await prisma.order.create({
            data: {
                userId: user.id,
                addressId: address.id,
                subtotal,
                shippingCost,
                total,
                currency: 'ZAR',
                status: 'PENDING',
                paymentStatus: 'PENDING',
                items: {
                    create: orderItems,
                },
            },
            include: {
                items: true,
                address: true,
            },
        });

        return NextResponse.json({
            orderId: order.id,
            total: order.total,
            currency: order.currency,
        });
    } catch (error) {
        console.error('Error creating order:', error);
        return NextResponse.json(
            { error: 'Failed to create order' },
            { status: 500 }
        );
    }
}
