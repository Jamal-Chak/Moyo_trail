import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/auth';

/**
 * Update a coupon
 * PATCH /api/admin/coupons/[id]
 */
export async function PATCH(
    request: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    const session = await getSession();
    const id = params.id;

    try {
        const body = await request.json();
        const { active, usageLimit, expiryDate } = body;

        const updateData: any = {};
        if (active !== undefined) updateData.active = active;
        if (usageLimit !== undefined) updateData.usageLimit = usageLimit ? parseInt(usageLimit) : null;
        if (expiryDate !== undefined) updateData.expiryDate = expiryDate ? new Date(expiryDate) : null;

        const coupon = await (prisma as any).coupon.update({
            where: { id },
            data: updateData,
        });

        return NextResponse.json(coupon);
    } catch (error) {
        console.error('Error updating coupon:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

/**
 * Delete a coupon
 * DELETE /api/admin/coupons/[id]
 */
export async function DELETE(
    request: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    const session = await getSession();
    const id = params.id;

    try {
        await (prisma as any).coupon.delete({
            where: { id }
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting coupon:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
