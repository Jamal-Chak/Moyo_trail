import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const featured = searchParams.get('featured');
        const search = searchParams.get('search');
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '20');

        const where: any = {};

        // Filter by category
        if (category) {
            const categoryRecord = await prisma.category.findUnique({
                where: { slug: category },
            });
            if (categoryRecord) {
                where.categoryId = categoryRecord.id;
            }
        }

        // Filter by featured
        if (featured === 'true') {
            where.featured = true;
        }

        // Search by name or description
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
            ];
        }

        // Get total count for pagination
        const total = await prisma.product.count({ where });

        // Get products with pagination
        const products = await prisma.product.findMany({
            where,
            include: {
                category: {
                    select: {
                        name: true,
                        slug: true,
                    },
                },
                inventory: {
                    select: {
                        quantity: true,
                    },
                },
            },
            skip: (page - 1) * limit,
            take: limit,
            orderBy: [
                { featured: 'desc' },
                { createdAt: 'desc' },
            ],
        });

        return NextResponse.json({
            products,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        return NextResponse.json(
            { error: 'Failed to fetch products' },
            { status: 500 }
        );
    }
}
