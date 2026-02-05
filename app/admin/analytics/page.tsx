"use client";

import { useEffect, useState } from "react";
import {
    BarChart3,
    TrendingUp,
    DollarSign,
    Tag,
    ArrowUpRight,
    ArrowDownRight,
    PieChart
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

interface CouponAnalytic {
    id: string;
    code: string;
    usageCount: number;
    totalRevenue: number;
    totalDiscount: number;
    averageOrderValue: number;
    active: boolean;
}

interface AnalyticsData {
    coupons: CouponAnalytic[];
    summary: {
        totalCouponRevenue: number;
        totalCouponDiscount: number;
        noCouponStats: CouponAnalytic;
    };
}

export default function AnalyticsPage() {
    const [data, setData] = useState<AnalyticsData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const response = await fetch("/api/admin/analytics/coupons");
            const result = await response.json();
            if (response.ok) {
                setData(result);
            }
        } catch (error) {
            toast.error("Failed to fetch analytics");
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) return <div className="p-8 text-center">Analysing expedition data...</div>;

    const totalRevenue = (data?.summary.totalCouponRevenue || 0) + (data?.summary.noCouponStats.totalRevenue || 0);

    return (
        <div className="space-y-8 pb-12">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Expedition Intelligence</h1>
                <p className="text-muted-foreground uppercase text-xs font-black tracking-widest">Revenue & Performance Insights</p>
            </div>

            {/* Quick Stats */}
            <div className="grid gap-6 md:grid-cols-4">
                <Card className="bg-neutral-900 border-neutral-800">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Total Revenue</CardTitle>
                        <DollarSign className="w-4 h-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black text-white">{formatCurrency(totalRevenue)}</div>
                        <p className="text-xs text-emerald-500 flex items-center gap-1 mt-1">
                            <TrendingUp className="w-3 h-3" />
                            +12.5% from last month
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-neutral-900 border-neutral-800">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Coupon Revenue</CardTitle>
                        <Tag className="w-4 h-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black text-white">{formatCurrency(data?.summary.totalCouponRevenue || 0)}</div>
                        <div className="w-full bg-neutral-800 h-1.5 rounded-full mt-2">
                            <div
                                className="bg-orange-500 h-1.5 rounded-full"
                                style={{ width: `${(data?.summary.totalCouponRevenue || 0) / totalRevenue * 100}%` }}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-neutral-900 border-neutral-800">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Total Discounts</CardTitle>
                        <ArrowDownRight className="w-4 h-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black text-white">{formatCurrency(data?.summary.totalCouponDiscount || 0)}</div>
                        <p className="text-xs text-muted-foreground mt-1">Investment in growth</p>
                    </CardContent>
                </Card>

                <Card className="bg-neutral-900 border-neutral-800">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Avg Order (AOV)</CardTitle>
                        <BarChart3 className="w-4 h-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black text-white">{formatCurrency(data?.summary.noCouponStats.averageOrderValue || 0)}</div>
                        <p className="text-xs text-muted-foreground mt-1">Non-discounted baseline</p>
                    </CardContent>
                </Card>
            </div>

            {/* Performance Table */}
            <Card className="bg-neutral-900 border-neutral-800 overflow-hidden">
                <CardHeader className="border-b border-neutral-800 bg-neutral-950/50">
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                        <PieChart className="w-5 h-5 text-primary" />
                        Campaign ROI Analysis
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm uppercase tracking-tighter">
                            <thead className="bg-neutral-950 text-muted-foreground border-b border-neutral-800">
                                <tr>
                                    <th className="px-6 py-4 font-black">Campaign</th>
                                    <th className="px-6 py-4 font-black">Usage</th>
                                    <th className="px-6 py-4 font-black text-right">Revenue</th>
                                    <th className="px-6 py-4 font-black text-right">Discount</th>
                                    <th className="px-6 py-4 font-black text-right">AOV</th>
                                    <th className="px-6 py-4 font-black text-right">Relative Lift</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-800">
                                {data?.coupons.map((coupon) => {
                                    const lift = ((coupon.averageOrderValue / (data?.summary.noCouponStats.averageOrderValue || 1)) - 1) * 100;
                                    return (
                                        <tr key={coupon.id} className="hover:bg-neutral-800/50 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-mono font-bold text-primary">{coupon.code}</span>
                                                    {!coupon.active && <span className="text-[8px] bg-red-500/10 text-red-500 px-1 rounded">Inactive</span>}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-bold text-neutral-400 group-hover:text-white transition-colors">
                                                {coupon.usageCount}
                                            </td>
                                            <td className="px-6 py-4 text-right font-black text-white">
                                                {formatCurrency(coupon.totalRevenue)}
                                            </td>
                                            <td className="px-6 py-4 text-right text-red-400 font-bold">
                                                {formatCurrency(coupon.totalDiscount)}
                                            </td>
                                            <td className="px-6 py-4 text-right text-neutral-400">
                                                {formatCurrency(coupon.averageOrderValue)}
                                            </td>
                                            <td className={`px-6 py-4 text-right font-black ${lift >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                                <div className="flex items-center justify-end gap-1">
                                                    {lift >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                                    {lift.toFixed(1)}%
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
