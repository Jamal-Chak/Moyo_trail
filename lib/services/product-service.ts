import { prisma } from '@/lib/db'

export interface ProductFilter {
    category?: string
    featured?: boolean
    inStock?: boolean
    search?: string
}

export interface ProductSort {
    field: 'price' | 'name' | 'createdAt'
    order: 'asc' | 'desc'
}

export class ProductService {
    /**
     * Get all products with optional filtering and sorting
     */
    async getProducts(filter?: ProductFilter, sort?: ProductSort) {
        const where: any = {}

        if (filter?.category) {
            where.category = {
                slug: filter.category,
            }
        }

        if (filter?.featured !== undefined) {
            where.featured = filter.featured
        }

        if (filter?.inStock !== undefined) {
            where.inStock = filter.inStock
        }

        if (filter?.search) {
            where.OR = [
                { name: { contains: filter.search, mode: 'insensitive' } },
                { description: { contains: filter.search, mode: 'insensitive' } },
            ]
        }

        const orderBy: any = {}
        if (sort) {
            orderBy[sort.field] = sort.order
        } else {
            orderBy.createdAt = 'desc'
        }

        return prisma.product.findMany({
            where,
            include: {
                category: true,
                inventory: true,
            },
            orderBy,
        })
    }

    /**
     * Get a single product by slug
     */
    async getProductBySlug(slug: string) {
        return prisma.product.findUnique({
            where: { slug },
            include: {
                category: true,
                inventory: true,
                reviews: {
                    include: {
                        user: {
                            select: {
                                name: true,
                                email: true,
                            },
                        },
                    },
                    orderBy: {
                        createdAt: 'desc',
                    },
                },
            },
        })
    }

    /**
     * Get featured products
     */
    async getFeaturedProducts(limit = 8) {
        return prisma.product.findMany({
            where: {
                featured: true,
                inStock: true,
            },
            include: {
                category: true,
                inventory: true,
            },
            take: limit,
            orderBy: {
                createdAt: 'desc',
            },
        })
    }

    /**
     * Get products by category
     */
    async getProductsByCategory(categorySlug: string) {
        return prisma.product.findMany({
            where: {
                category: {
                    slug: categorySlug,
                },
            },
            include: {
                category: true,
                inventory: true,
            },
            orderBy: {
                name: 'asc',
            },
        })
    }

    /**
     * Check product availability
     */
    async checkAvailability(productId: string, quantity: number): Promise<boolean> {
        const inventory = await prisma.inventory.findUnique({
            where: { productId },
        })

        if (!inventory) {
            return false
        }

        const available = inventory.quantity - inventory.reserved
        return available >= quantity
    }

    /**
     * Get all categories
     */
    async getCategories() {
        return prisma.category.findMany({
            include: {
                _count: {
                    select: {
                        products: true,
                    },
                },
            },
            orderBy: {
                name: 'asc',
            },
        })
    }
}

export const productService = new ProductService()
