"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2, Edit2, Ticket, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

interface Coupon {
    id: string;
    code: string;
    discountType: string;
    discountValue: number;
    minOrderAmount: number;
    expiryDate: string | null;
    usageLimit: number | null;
    usageCount: number;
    active: boolean;
    createdAt: string;
}

export default function CouponsPage() {
    const [coupons, setCoupons] = useState<Coupon[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchCoupons();
    }, []);

    const fetchCoupons = async () => {
        try {
            const response = await fetch("/api/admin/coupons");
            const data = await response.json();
            if (response.ok) {
                setCoupons(data);
            } else {
                toast.error(data.error || "Failed to fetch coupons");
            }
        } catch (error) {
            toast.error("An error occurred while fetching coupons");
        } finally {
            setIsLoading(false);
        }
    };

    const toggleStatus = async (id: string, currentStatus: boolean) => {
        try {
            const response = await fetch(`/api/admin/coupons/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ active: !currentStatus }),
            });

            if (response.ok) {
                toast.success("Coupon status updated");
                fetchCoupons();
            } else {
                const data = await response.json();
                toast.error(data.error || "Failed to update status");
            }
        } catch (error) {
            toast.error("An error occurred while updating status");
        }
    };

    if (isLoading) {
        return <div className="p-8 text-center">Loading coupons...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Coupons</h1>
                <Link href="/admin/coupons/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Coupon
                    </Button>
                </Link>
            </div>

            <div className="grid gap-6">
                {coupons.length === 0 ? (
                    <Card>
                        <CardContent className="p-12 text-center text-muted-foreground">
                            <Ticket className="mx-auto h-12 w-12 mb-4 opacity-20" />
                            <p>No coupons found. Create your first promotional code!</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="rounded-xl border shadow-sm overflow-hidden bg-card">
                        <table className="w-full text-left text-sm uppercase tracking-wider">
                            <thead className="bg-muted/50 border-b">
                                <tr>
                                    <th className="px-6 py-4 font-bold">Code</th>
                                    <th className="px-6 py-4 font-bold">Discount</th>
                                    <th className="px-6 py-4 font-bold">Usage</th>
                                    <th className="px-6 py-4 font-bold">Expires</th>
                                    <th className="px-6 py-4 font-bold">Status</th>
                                    <th className="px-6 py-4 font-bold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {coupons.map((coupon) => (
                                    <tr key={coupon.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-4 font-mono font-bold text-primary">
                                            {coupon.code}
                                        </td>
                                        <td className="px-6 py-4">
                                            {coupon.discountType === 'PERCENTAGE'
                                                ? `${coupon.discountValue}% OFF`
                                                : `${formatCurrency(coupon.discountValue)} OFF`
                                            }
                                            <p className="text-[10px] text-muted-foreground lowercase mt-0.5">
                                                Min: {formatCurrency(coupon.minOrderAmount)}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold">{coupon.usageCount}</span>
                                                <span className="text-muted-foreground">/</span>
                                                <span className="text-muted-foreground">
                                                    {coupon.usageLimit || '∞'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {coupon.expiryDate
                                                ? new Date(coupon.expiryDate).toLocaleDateString()
                                                : "No Expiry"
                                            }
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => toggleStatus(coupon.id, coupon.active)}
                                                className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold uppercase transition-colors ${coupon.active
                                                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                                                        : "bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400"
                                                    }`}
                                            >
                                                {coupon.active ? (
                                                    <><CheckCircle2 className="h-3 w-3" /> Active</>
                                                ) : (
                                                    <><XCircle className="h-3 w-3" /> Inactive</>
                                                )}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="ghost" size="icon">
                                                    <Edit2 className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600">
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
