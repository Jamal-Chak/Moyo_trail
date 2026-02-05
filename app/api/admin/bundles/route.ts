import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/auth';

/**
 * Get all bundles
 * GET /api/admin/bundles
 */
export async function GET(request: NextRequest) {
    const session = await getSession();

    try {
        const bundles = await (prisma as any).bundle.findMany({
            include: {
                products: {
                    include: {
                        product: {
                            select: {
                                name: true,
                                price: true,
                                images: {
                                    take: 1
                                }
                            }
                        }
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(bundles);
    } catch (error) {
        console.error('Error fetching bundles:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

/**
 * Create a new bundle
 * POST /api/admin/bundles
 */
export async function POST(request: NextRequest) {
    const session = await getSession();

    try {
        const body = await request.json();
        const {
            name,
            slug,
            description,
            price,
            productIds,
            active,
            image
        } = body;

        if (!name || !slug || !price || !productIds || productIds.length === 0) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const bundle = await (prisma as any).bundle.create({
            data: {
                name,
                slug: slug.toLowerCase(),
                description,
                price: parseFloat(price),
                active: active !== undefined ? active : true,
                image,
                products: {
                    create: productIds.map((id: string) => ({
                        productId: id
                    }))
                }
            }
        });

        return NextResponse.json(bundle);
    } catch (error: any) {
        console.error('Error creating bundle:', error);
        if (error.code === 'P2002') {
            return NextResponse.json({ error: 'Bundle slug already exists' }, { status: 400 });
        }
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
