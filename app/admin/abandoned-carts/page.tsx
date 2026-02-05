"use client";

import { useEffect, useState } from "react";
import { ShoppingCart, Mail, Clock, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

interface CartItem {
    id: string;
    product: {
        name: string;
        price: number;
    };
    quantity: number;
}

interface AbandonedCart {
    id: string;
    userId: string | null;
    email: string | null;
    updatedAt: string;
    user?: {
        name: string;
        email: string;
    };
    items: CartItem[];
}

export default function AbandonedCartsPage() {
    const [carts, setCarts] = useState<AbandonedCart[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchCarts();
    }, []);

    const fetchCarts = async () => {
        try {
            const response = await fetch("/api/admin/abandoned-carts");
            const data = await response.json();
            if (response.ok) {
                // Filter carts updated more than 30 minutes ago to consider "abandoned"
                const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
                const abandoned = data.filter((cart: AbandonedCart) =>
                    new Date(cart.updatedAt) < thirtyMinutesAgo
                );
                setCarts(abandoned);
            }
        } catch (error) {
            toast.error("Failed to fetch abandoned carts");
        } finally {
            setIsLoading(false);
        }
    };

    const sendReminder = async (cartId: string) => {
        try {
            const response = await fetch("/api/admin/abandoned-carts/recover", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ cartId }),
            });

            if (response.ok) {
                toast.success("Recovery email sent to customer!");
            } else {
                const data = await response.json();
                toast.error(data.error || "Failed to send email");
            }
        } catch (error) {
            toast.error("An error occurred while sending the email");
        }
    };

    if (isLoading) return <div className="p-8 text-center">Loading abandoned carts...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">Abandoned Carts</h1>
                    <p className="text-muted-foreground text-sm uppercase font-semibold">Carts left inactive for {">"} 30 mins</p>
                </div>
                <div className="bg-orange-500/10 text-orange-500 px-4 py-2 rounded-lg border border-orange-500/20 text-sm font-bold flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {carts.length} Opportunities Found
                </div>
            </div>

            <div className="grid gap-6">
                {carts.length === 0 ? (
                    <Card className="border-dashed bg-transparent">
                        <CardContent className="p-12 text-center text-muted-foreground">
                            <ShoppingCart className="mx-auto h-12 w-12 mb-4 opacity-10" />
                            <p>No abandoned carts detected. Your conversion rate is looking great!</p>
                        </CardContent>
                    </Card>
                ) : (
                    carts.map((cart) => {
                        const total = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
                        const customerId = cart.user?.email || cart.email || "Anonymous Hunter";

                        return (
                            <Card key={cart.id} className="overflow-hidden bg-neutral-900 border-neutral-800 hover:border-neutral-700 transition-all group">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-neutral-800">
                                        <div className="p-6 flex-1">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                                    {customerId.slice(0, 2).toUpperCase()}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-white">{customerId}</h3>
                                                    <p className="text-xs text-muted-foreground flex items-center gap-1 uppercase">
                                                        <Clock className="h-3 w-3" />
                                                        Last Active: {new Date(cart.updatedAt).toLocaleString()}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                {cart.items.map((item) => (
                                                    <div key={item.id} className="flex justify-between text-sm">
                                                        <span className="text-neutral-400">
                                                            {item.quantity}x {item.product.name}
                                                        </span>
                                                        <span className="text-neutral-200">
                                                            {formatCurrency(item.product.price * item.quantity)}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="p-6 bg-neutral-950/50 flex flex-col justify-between md:w-64">
                                            <div className="mb-4">
                                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Potential Value</p>
                                                <p className="text-2xl font-black text-primary">{formatCurrency(total)}</p>
                                            </div>

                                            <div className="space-y-2">
                                                <Button
                                                    className="w-full font-bold uppercase tracking-tight"
                                                    disabled={!cart.email && !cart.user?.email}
                                                    onClick={() => sendReminder(cart.id)}
                                                >
                                                    <Mail className="mr-2 h-4 w-4" />
                                                    Recover Cart
                                                </Button>
                                                <Button variant="ghost" size="sm" className="w-full text-red-500 hover:text-red-400 hover:bg-neutral-800 font-bold uppercase text-[10px]">
                                                    <Trash2 className="mr-2 h-3 w-3" />
                                                    Dismiss
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })
                )}
            </div>
        </div>
    );
}
