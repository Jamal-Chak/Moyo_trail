"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCartStore } from "@/lib/store/cart-store";
import { formatCurrency } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { calculateShipping, SHIPPING_RULES, ShippingRegion } from "@/lib/shipping";
import { Select } from "@/components/ui/select";

export default function CartPage() {
    const { items, updateQuantity, removeItem, getTotalPrice, selectedRegion, setRegion } = useCartStore();

    const subtotal = getTotalPrice();
    const shippingFee = calculateShipping(selectedRegion, subtotal);
    const total = subtotal + shippingFee;

    const shippingOptions = Object.values(SHIPPING_RULES).map(rule => ({
        value: rule.region,
        label: rule.label
    }));

    if (items.length === 0) {
        return (
            <div className="mx-auto max-w-7xl px-4 py-24 text-center lg:px-8">
                <ShoppingBag className="mx-auto h-24 w-24 text-muted-foreground" />
                <h1 className="mt-6 font-heading text-3xl font-bold">
                    Your cart is empty
                </h1>
                <p className="mt-2 text-muted-foreground">
                    Start shopping to add items to your cart
                </p>
                <Button asChild className="mt-8" size="lg">
                    <Link href="/shop">
                        Browse Products
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <h1 className="mb-8 font-heading text-3xl font-bold">Shopping Cart</h1>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                    <div className="space-y-4">
                        {items.map((item) => (
                            <Card key={item.id}>
                                <CardContent className="p-4">
                                    <div className="flex gap-4">
                                        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                                            <Image
                                                src={typeof item.images[0] === 'string' ? item.images[0] : item.images[0]?.url || '/placeholder.png'}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                                sizes="96px"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col justify-between">
                                            <div>
                                                <Link
                                                    href={`/shop/${item.slug}`}
                                                    className="font-semibold hover:text-primary"
                                                >
                                                    {item.name}
                                                </Link>
                                                <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                                                    {item.description}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.quantity - 1)
                                                        }
                                                    >
                                                        <Minus className="h-4 w-4" />
                                                    </Button>
                                                    <Input
                                                        type="number"
                                                        value={item.quantity}
                                                        onChange={(e) =>
                                                            updateQuantity(
                                                                item.id,
                                                                parseInt(e.target.value) || 1
                                                            )
                                                        }
                                                        className="h-8 w-16 text-center"
                                                        min="1"
                                                    />
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.quantity + 1)
                                                        }
                                                    >
                                                        <Plus className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-destructive"
                                                    onClick={() => removeItem(item.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold">
                                                {formatCurrency(item.price * item.quantity, item.currency)}
                                            </p>
                                            <p className="mt-1 text-sm text-muted-foreground">
                                                {formatCurrency(item.price, item.currency)} each
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Order Summary */}
                <div>
                    <Card className="sticky top-24">
                        <CardContent className="p-6">
                            <h2 className="mb-4 font-heading text-xl font-bold">
                                Order Summary
                            </h2>
                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span className="font-medium">
                                        {formatCurrency(subtotal)}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                                        Shipping Destination
                                    </label>
                                    <Select
                                        value={selectedRegion}
                                        onValueChange={(val) => setRegion(val as ShippingRegion)}
                                        options={shippingOptions}
                                        className="w-full"
                                    />
                                    {SHIPPING_RULES[selectedRegion].freeThreshold && subtotal < SHIPPING_RULES[selectedRegion].freeThreshold! && (
                                        <p className="text-[10px] text-primary">
                                            Add {formatCurrency(SHIPPING_RULES[selectedRegion].freeThreshold! - subtotal)} more for free shipping in SA!
                                        </p>
                                    )}
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Shipping Fee</span>
                                    <span className={shippingFee === 0 ? "text-green-600 font-medium" : "font-medium"}>
                                        {shippingFee === 0 ? "FREE" : formatCurrency(shippingFee)}
                                    </span>
                                </div>
                                <div className="border-t pt-4">
                                    <div className="flex justify-between items-baseline">
                                        <span className="font-bold text-lg">Total</span>
                                        <div className="text-right">
                                            <span className="font-bold text-2xl text-primary">
                                                {formatCurrency(total)}
                                            </span>
                                            <p className="text-[10px] text-muted-foreground">VAT Included</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <Button asChild className="mt-6 w-full" size="lg">
                                <Link href="/checkout">
                                    Proceed to Checkout
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                className="mt-3 w-full"
                                size="lg"
                            >
                                <Link href="/shop">Continue Shopping</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
