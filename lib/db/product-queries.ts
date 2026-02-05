import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';

// Define the include options for product queries
export const productWithRelations = Prisma.validator<Prisma.ProductFindFirstArgs>()({
    include: {
        images: {
            orderBy: {
                order: 'asc',
            },
        },
        category: true,
        brand: true,
        inventory: true,
        reviews: {
            include: {
                user: {
                    select: {
                        name: true,
                    },
                },
            },
        },
    },
});

// Infer the type from the query
export type ProductWithRelations = Prisma.ProductGetPayload<typeof productWithRelations>;

// Get product by slug or SKU
export async function getProductBySlug(slug: string) {
    return prisma.product.findFirst({
        where: {
            OR: [
                { slug: slug },
                { sku: slug },
            ],
        },
        ...productWithRelations,
    }) as Promise<ProductWithRelations | null>;
}

// Get related products with improved logic
export async function getRelatedProducts(
    productId: string,
    categoryId: string | null,
    price: number,
    limit: number = 4
) {
    if (!categoryId) return [];

    const priceMin = price * 0.7;
    const priceMax = price * 1.3;

    return prisma.product.findMany({
        where: {
            categoryId,
            id: { not: productId },
            inStock: true,
            price: {
                gte: priceMin,
                lte: priceMax,
            },
        },
        include: {
            category: true,
            images: {
                take: 1,
                orderBy: {
                    order: 'asc',
                },
            },
        },
        take: limit,
        orderBy: {
            createdAt: 'desc',
        },
    });
}

// Get suggested products for "Frequently Bought Together"
export async function getSuggestedProducts(
    productId: string,
    categoryId: string | null,
    price: number,
    limit: number = 3
) {
    if (!categoryId) return [];

    return prisma.product.findMany({
        where: {
            categoryId,
            id: { not: productId },
            inStock: true,
            OR: [
                { price: { lt: price * 0.5 } },
                { price: { gt: price * 0.3, lt: price * 0.8 } },
            ],
        },
        include: {
            images: {
                take: 1,
                orderBy: {
                    order: 'asc',
                },
            },
            category: true,
        },
        take: limit,
        orderBy: {
            featured: 'desc',
        },
    });
}
