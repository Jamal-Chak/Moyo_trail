import { prisma } from '@/lib/db';

export class InventoryService {
    /**
     * Reserving inventory when an order is created
     */
    static async reserveInventory(items: { productId: string; quantity: number }[]) {
        return prisma.$transaction(
            items.map((item) =>
                prisma.inventory.update({
                    where: { productId: item.productId },
                    data: {
                        reserved: { increment: item.quantity },
                        quantity: { decrement: item.quantity },
                    },
                })
            )
        );
    }

    /**
     * Finalizing inventory deduction after successful payment
     */
    static async completeInventoryDeduction(items: { productId: string; quantity: number }[]) {
        return prisma.$transaction(
            items.map((item) =>
                prisma.inventory.update({
                    where: { productId: item.productId },
                    data: {
                        reserved: { decrement: item.quantity },
                    },
                })
            )
        );
    }

    /**
     * Releasing reserved inventory if order is cancelled or expires
     */
    static async releaseReservedInventory(items: { productId: string; quantity: number }[]) {
        return prisma.$transaction(
            items.map((item) =>
                prisma.inventory.update({
                    where: { productId: item.productId },
                    data: {
                        reserved: { decrement: item.quantity },
                        quantity: { increment: item.quantity },
                    },
                })
            )
        );
    }

    /**
     * Check if enough stock exists for a set of items
     */
    static async checkStockAvailability(items: { productId: string; quantity: number }[]) {
        const productIds = items.map(i => i.productId);
        const inventories = await prisma.inventory.findMany({
            where: { productId: { in: productIds } },
        });

        const shortages = items.filter(item => {
            const inv = inventories.find(i => i.productId === item.productId);
            return !inv || inv.quantity < item.quantity;
        });

        return {
            available: shortages.length === 0,
            shortages: shortages.map(s => s.productId),
        };
    }
}
