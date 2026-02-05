import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;

        // Try to find by slug first, then SKU
        const product = await prisma.product.findFirst({
            where: {
                OR: [
                    { slug: slug },
                    { sku: slug }
                ]
            },
            include: {
                category: {
                    select: {
                        name: true,
                        slug: true,
                    },
                },
                brand: {
                    select: {
                        name: true,
                        slug: true,
                        logo: true,
                    },
                },
                images: {
                    orderBy: {
                        order: 'asc',
                    },
                },
                variants: {
                    where: {
                        stock: { gt: 0 }
                    }
                },
                inventory: {
                    select: {
                        quantity: true,
                    },
                },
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
        });

        if (!product) {
            return NextResponse.json(
                { error: 'Product not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(product);
    } catch (error) {
        console.error('Error fetching product:', error);
        return NextResponse.json(
            { error: 'Failed to fetch product' },
            { status: 500 }
        );
    }
}
