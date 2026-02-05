"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Ticket, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function NewCouponPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        code: "",
        discountType: "PERCENTAGE",
        discountValue: "",
        minOrderAmount: "0",
        expiryDate: "",
        usageLimit: "",
        active: true,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch("/api/admin/coupons", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                toast.success("Coupon created successfully");
                router.push("/admin/coupons");
            } else {
                const data = await response.json();
                toast.error(data.error || "Failed to create coupon");
            }
        } catch (error) {
            toast.error("An error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">New Coupon</h1>
                    <p className="text-muted-foreground text-sm uppercase font-semibold">Generate a new promotional code</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <Card>
                    <CardHeader className="bg-primary/5 border-b mb-6">
                        <CardTitle className="flex items-center gap-2">
                            <Ticket className="h-5 w-5" />
                            Coupon Details
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="code" className="font-bold uppercase text-[10px]">Coupon Code</Label>
                            <Input
                                id="code"
                                placeholder="E.g. ADVENTURE10"
                                value={formData.code}
                                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                required
                                className="font-mono text-lg font-bold"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label className="font-bold uppercase text-[10px]">Discount Type</Label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    value={formData.discountType}
                                    onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                                    required
                                >
                                    <option value="PERCENTAGE">Percentage (%)</option>
                                    <option value="FIXED">Fixed Amount (R)</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="value" className="font-bold uppercase text-[10px]">
                                    {formData.discountType === 'PERCENTAGE' ? 'Percentage Off (%)' : 'Amount Off (R)'}
                                </Label>
                                <Input
                                    id="value"
                                    type="number"
                                    placeholder={formData.discountType === 'PERCENTAGE' ? '10' : '100'}
                                    value={formData.discountValue}
                                    onChange={(e) => setFormData({ ...formData, discountValue: e.target.value })}
                                    required
                                    min="0"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="minOrder" className="font-bold uppercase text-[10px]">Minimum Order Amount (R)</Label>
                            <Input
                                id="minOrder"
                                type="number"
                                placeholder="0"
                                value={formData.minOrderAmount}
                                onChange={(e) => setFormData({ ...formData, minOrderAmount: e.target.value })}
                                required
                                min="0"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="expiry" className="font-bold uppercase text-[10px]">Expiry Date (Optional)</Label>
                                <Input
                                    id="expiry"
                                    type="date"
                                    value={formData.expiryDate}
                                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="limit" className="font-bold uppercase text-[10px]">Usage Limit (Optional)</Label>
                                <Input
                                    id="limit"
                                    type="number"
                                    placeholder="No limit"
                                    value={formData.usageLimit}
                                    onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value })}
                                    min="1"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t">
                            <input
                                id="active"
                                type="checkbox"
                                checked={formData.active}
                                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <Label htmlFor="active" className="text-sm font-medium">Coupon is active and ready to use</Label>
                        </div>
                    </CardContent>
                </Card>

                <div className="mt-8 flex justify-end gap-3">
                    <Button type="button" variant="outline" onClick={() => router.back()} disabled={isSubmitting}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={isSubmitting} className="min-w-[150px]">
                        {isSubmitting ? "Creating..." : (
                            <><Save className="mr-2 h-4 w-4" /> Create Coupon</>
                        )}
                    </Button>
                </div>
            </form>
        </div>
    );
}
