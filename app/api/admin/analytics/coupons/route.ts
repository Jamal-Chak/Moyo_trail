import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/auth';

/**
 * Get coupon performance analytics
 * GET /api/admin/analytics/coupons
 */
export async function GET(request: NextRequest) {
    const session = await getSession();

    try {
        // Find all coupons and leur related orders
        const coupons = await (prisma as any).coupon.findMany({
            include: {
                orders: {
                    where: {
                        paymentStatus: 'COMPLETED'
                    },
                    select: {
                        total: true,
                        discountAmount: true,
                        createdAt: true
                    }
                }
            }
        });

        const analytics = coupons.map((coupon: any) => {
            const usageCount = coupon.orders.length;
            const totalRevenue = coupon.orders.reduce((sum: number, order: any) => sum + order.total, 0);
            const totalDiscount = coupon.orders.reduce((sum: number, order: any) => sum + order.discountAmount, 0);
            const averageOrderValue = usageCount > 0 ? totalRevenue / usageCount : 0;

            return {
                id: coupon.id,
                code: coupon.code,
                usageCount,
                totalRevenue,
                totalDiscount,
                averageOrderValue,
                active: coupon.active
            };
        });

        // Add "No Coupon" orders for comparison
        const noCouponOrders = await prisma.order.findMany({
            where: {
                couponId: null,
                paymentStatus: 'COMPLETED'
            },
            select: {
                total: true
            }
        } as any);

        const noCouponStats = {
            id: 'no-coupon',
            code: 'NO CODE',
            usageCount: noCouponOrders.length,
            totalRevenue: noCouponOrders.reduce((sum: number, order: any) => sum + order.total, 0),
            totalDiscount: 0,
            averageOrderValue: noCouponOrders.length > 0 ? noCouponOrders.reduce((sum, order) => sum + order.total, 0) / noCouponOrders.length : 0,
            active: true
        };

        return NextResponse.json({
            coupons: analytics.sort((a: any, b: any) => b.totalRevenue - a.totalRevenue),
            summary: {
                totalCouponRevenue: analytics.reduce((sum: number, c: any) => sum + c.totalRevenue, 0),
                totalCouponDiscount: analytics.reduce((sum: number, c: any) => sum + c.totalDiscount, 0),
                noCouponStats
            }
        });

    } catch (error) {
        console.error('Analytics error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
