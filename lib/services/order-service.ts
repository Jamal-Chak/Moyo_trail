import { prisma } from '@/lib/db'
import type { Prisma } from '@prisma/client'

export interface CreateOrderData {
    userId: string
    items: Array<{
        productId: string
        quantity: number
        price: number
        name: string
        image?: string
    }>
    address: {
        fullName: string
        phone: string
        addressLine1: string
        addressLine2?: string
        city: string
        state?: string
        postalCode: string
        country: string
    }
    shippingCost: number
    tax?: number
}

export interface UpdateOrderStatusData {
    orderId: string
    status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED'
    paymentStatus?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
    paymentIntentId?: string
    notes?: string
}

export class OrderService {
    /**
     * Create a new order with items and address
     */
    async createOrder(data: CreateOrderData) {
        const { userId, items, address, shippingCost, tax = 0 } = data

        // Calculate subtotal
        const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const total = subtotal + shippingCost + tax

        // Create or get address
        const userAddress = await prisma.address.create({
            data: {
                userId,
                ...address,
            },
        })

        // Create order with items
        const order = await prisma.order.create({
            data: {
                userId,
                addressId: userAddress.id,
                status: 'PENDING',
                paymentStatus: 'PENDING',
                subtotal,
                shippingCost,
                tax,
                total,
                currency: 'ZAR', // TODO: Make dynamic based on country
                items: {
                    create: items.map((item) => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.price,
                        name: item.name,
                        image: item.image,
                    })),
                },
            },
            include: {
                items: true,
                address: true,
            },
        })

        // Reserve inventory
        for (const item of items) {
            await this.reserveInventory(item.productId, item.quantity)
        }

        return order
    }

    /**
     * Update order status
     */
    async updateOrderStatus(data: UpdateOrderStatusData) {
        const { orderId, status, paymentStatus, paymentIntentId, notes } = data

        const order = await prisma.order.update({
            where: { id: orderId },
            data: {
                status,
                ...(paymentStatus && { paymentStatus }),
                ...(paymentIntentId && { paymentIntentId }),
                ...(notes && { notes }),
            },
            include: {
                items: true,
                address: true,
                user: true,
            },
        })

        // If order is cancelled or refunded, release inventory
        if (status === 'CANCELLED' || status === 'REFUNDED') {
            for (const item of order.items) {
                if (item.productId) {
                    await this.releaseInventory(item.productId, item.quantity)
                }
            }
        }

        return order
    }

    /**
     * Get order by ID
     */
    async getOrder(orderId: string) {
        return prisma.order.findUnique({
            where: { id: orderId },
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
                address: true,
                payment: true,
                user: true,
            },
        })
    }

    /**
     * Get orders for a user
     */
    async getUserOrders(userId: string) {
        return prisma.order.findMany({
            where: { userId },
            include: {
                items: true,
                address: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        })
    }

    /**
     * Create payment record
     */
    async createPayment(data: {
        orderId: string
        amount: number
        currency: string
        status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
        gateway: string
        transactionId?: string
        metadata?: any
    }) {
        return prisma.payment.create({
            data,
        })
    }

    /**
     * Update payment status
     */
    async updatePayment(
        orderId: string,
        data: {
            status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
            transactionId?: string
            metadata?: any
        }
    ) {
        return prisma.payment.update({
            where: { orderId },
            data,
        })
    }

    /**
     * Reserve inventory for order
     */
    private async reserveInventory(productId: string, quantity: number) {
        const inventory = await prisma.inventory.findUnique({
            where: { productId },
        })

        if (!inventory) {
            throw new Error(`Inventory not found for product ${productId}`)
        }

        if (inventory.quantity - inventory.reserved < quantity) {
            throw new Error(`Insufficient inventory for product ${productId}`)
        }

        await prisma.inventory.update({
            where: { productId },
            data: {
                reserved: inventory.reserved + quantity,
            },
        })
    }

    /**
     * Release reserved inventory
     */
    private async releaseInventory(productId: string, quantity: number) {
        await prisma.inventory.update({
            where: { productId },
            data: {
                reserved: {
                    decrement: quantity,
                },
            },
        })
    }

    /**
     * Confirm inventory (move from reserved to sold)
     */
    async confirmInventory(orderId: string) {
        const order = await prisma.order.findUnique({
            where: { id: orderId },
            include: { items: true },
        })

        if (!order) {
            throw new Error(`Order ${orderId} not found`)
        }

        for (const item of order.items) {
            if (item.productId) {
                await prisma.inventory.update({
                    where: { productId: item.productId },
                    data: {
                        quantity: { decrement: item.quantity },
                        reserved: { decrement: item.quantity },
                    },
                })
            }
        }
    }
}

export const orderService = new OrderService()
