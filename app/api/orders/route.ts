import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { calculateShipping, getRegionByCountry } from '@/lib/shipping';
import { InventoryService } from '@/lib/services/inventory';
import type { CreateOrderRequest, OrderItemData } from '@/lib/types/order';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json() as CreateOrderRequest;
        const {
            items,
            shippingAddress,
            email,
            paymentMethod = 'CARD',
            couponId,
            discountAmount = 0,
        } = body;

        // Validate items
        if (!items || items.length === 0) {
            return NextResponse.json(
                { error: 'Cart is empty' },
                { status: 400 }
            );
        }

        // Check Stock Availability
        const stockCheck = await InventoryService.checkStockAvailability(items);
        if (!stockCheck.available) {
            return NextResponse.json(
                { error: 'Some items are no longer available in the requested quantity' },
                { status: 400 }
            );
        }

        // Get products and calculate totals
        let subtotal = 0;
        const orderItems: OrderItemData[] = [];

        for (const item of items) {
            const product = await prisma.product.findUnique({
                where: { id: item.productId },
            }) as any;

            if (!product) {
                return NextResponse.json(
                    { error: `Product not found: ${item.productId}` },
                    { status: 404 }
                );
            }

            if (!product.inStock) {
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
                image: product.images?.[0]?.url || null,
            });
        }

        // Calculate shipping
        const region = getRegionByCountry(shippingAddress.country);
        const shippingCost = calculateShipping(region, subtotal);

        // Re-calculate and verify discount server-side
        let verifiedDiscount = 0;
        if (couponId) {
            const coupon = await prisma.coupon.findUnique({
                where: { id: couponId }
            });
            if (coupon && coupon.active) {
                if (coupon.discountType === 'PERCENTAGE') {
                    verifiedDiscount = (subtotal * coupon.discountValue) / 100;
                } else {
                    verifiedDiscount = coupon.discountValue;
                }

                // Increment usage count
                await prisma.coupon.update({
                    where: { id: couponId },
                    data: { usageCount: { increment: 1 } }
                });
            }
        }

        const total = subtotal + shippingCost - verifiedDiscount;

        // Create or get user (simplified - in production use proper auth)
        let user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            user = await prisma.user.create({
                data: {
                    email,
                    name: `${shippingAddress.firstName || 'Customer'} ${shippingAddress.lastName || ''}`.trim(),
                },
            });
        }

        // Create address
        const address = await prisma.address.create({
            data: {
                userId: user.id,
                fullName: `${shippingAddress.firstName || 'Customer'} ${shippingAddress.lastName || ''}`.trim(),
                phone: shippingAddress.phone || '',
                addressLine1: shippingAddress.address || shippingAddress.street,
                city: shippingAddress.city,
                postalCode: shippingAddress.postalCode || shippingAddress.zipCode,
                country: shippingAddress.country,
            },
        });

        // Reserve Inventory
        await InventoryService.reserveInventory(items);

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
                paymentMethod,
                couponId: couponId || null,
                discountAmount: verifiedDiscount,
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
