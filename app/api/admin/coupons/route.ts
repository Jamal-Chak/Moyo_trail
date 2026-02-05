import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/auth';

/**
 * Get all coupons
 * GET /api/admin/coupons
 */
export async function GET(request: NextRequest) {
    const session = await getSession();
    // In a real app, check if user is admin
    // if (!session || session.user.role !== 'ADMIN') {
    //     return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    // }

    try {
        const coupons = await prisma.coupon.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(coupons);
    } catch (error) {
        console.error('Error fetching coupons:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

/**
 * Create a new coupon
 * POST /api/admin/coupons
 */
export async function POST(request: NextRequest) {
    const session = await getSession();

    try {
        const body = await request.json();
        const {
            code,
            discountType,
            discountValue,
            minOrderAmount,
            expiryDate,
            usageLimit,
            active
        } = body;

        if (!code || !discountType || discountValue === undefined) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const coupon = await prisma.coupon.create({
            data: {
                code: code.toUpperCase(),
                discountType,
                discountValue: parseFloat(discountValue),
                minOrderAmount: parseFloat(minOrderAmount || 0),
                expiryDate: expiryDate ? new Date(expiryDate) : null,
                usageLimit: usageLimit ? parseInt(usageLimit) : null,
                active: active !== undefined ? active : true,
            }
        });

        return NextResponse.json(coupon);
    } catch (error: any) {
        console.error('Error creating coupon:', error);
        if (error.code === 'P2002') {
            return NextResponse.json({ error: 'Coupon code already exists' }, { status: 400 });
        }
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
