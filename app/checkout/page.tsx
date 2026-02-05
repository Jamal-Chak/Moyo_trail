"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCartStore } from "@/lib/store/cart-store";
import { formatCurrency } from "@/lib/utils";
import { calculateShipping, COUNTRIES, getRegionByCountry } from "@/lib/shipping";
import { DeliveryInfo } from "@/components/checkout/delivery-info";

export default function CheckoutPage() {
    const { items, getTotalPrice, clearCart } = useCartStore();
    const [selectedCountry, setSelectedCountry] = useState("ZA");
    const [paymentMethod, setPaymentMethod] = useState("FLUTTERWAVE");
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        email: "",
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        postalCode: "",
        phone: "",
    });

    const [couponCode, setCouponCode] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
    const [couponLoading, setCouponLoading] = useState(false);
    const [couponError, setCouponError] = useState("");

    const subtotal = getTotalPrice();
    const region = getRegionByCountry(selectedCountry);
    const shipping = calculateShipping(region, subtotal);
    const discount = appliedCoupon ? appliedCoupon.discountAmount : 0;
    const total = subtotal + shipping - discount;

    const handleApplyCoupon = async () => {
        if (!couponCode) return;
        setCouponError("");
        setCouponLoading(true);

        try {
            const response = await fetch("/api/coupons/validate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ code: couponCode, subtotal }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to validate coupon");
            }

            setAppliedCoupon(data);
            setCouponCode("");
        } catch (err: any) {
            setCouponError(err.message);
            setAppliedCoupon(null);
        } finally {
            setCouponLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsProcessing(true);

        try {
            // Step 1: Create order
            const orderResponse = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: formData.email,
                    items: items.map((item) => ({
                        productId: item.id,
                        quantity: item.quantity,
                    })),
                    shippingAddress: {
                        firstName: formData.firstName,
                        lastName: formData.lastName,
                        address: formData.address,
                        city: formData.city,
                        postalCode: formData.postalCode,
                        phone: formData.phone,
                        country: selectedCountry,
                    },
                    paymentMethod,
                    couponId: appliedCoupon?.couponId,
                    discountAmount: discount,
                }),
            });

            if (!orderResponse.ok) {
                const errorData = await orderResponse.json();
                throw new Error(errorData.error || "Failed to create order");
            }

            const { orderId } = await orderResponse.json();

            // Step 2: Handle Payment
            if (paymentMethod === 'EFT' || paymentMethod === 'COD') {
                // For manual payments, skip gateway initialization
                clearCart();
                window.location.href = `/order-confirmation/${orderId}`;
                return;
            }

            // Initialize Flutterwave payment
            const paymentResponse = await fetch("/api/payments/initialize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId }),
            });

            if (!paymentResponse.ok) {
                const errorData = await paymentResponse.json();
                throw new Error(errorData.error || "Failed to initialize payment");
            }

            const { paymentUrl } = await paymentResponse.json();

            // Clear cart before redirecting
            clearCart();

            // Redirect to payment gateway
            window.location.href = paymentUrl;
        } catch (err: any) {
            console.error("Checkout error:", err);
            setError(err.message || "An error occurred during checkout");
            setIsProcessing(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="mx-auto max-w-7xl px-4 py-24 text-center lg:px-8">
                <h1 className="font-heading text-3xl font-bold">No items in cart</h1>
                <p className="mt-2 text-muted-foreground">
                    Add items to your cart before checking out
                </p>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <h1 className="mb-8 font-heading text-3xl font-bold">Checkout</h1>

            <form onSubmit={handleSubmit}>
                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Checkout Form */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Contact Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Contact Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Email
                                    </label>
                                    <Input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                        required
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Shipping Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Shipping Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium">
                                            First Name
                                        </label>
                                        <Input
                                            type="text"
                                            placeholder="John"
                                            value={formData.firstName}
                                            onChange={(e) =>
                                                setFormData({ ...formData, firstName: e.target.value })
                                            }
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-medium">
                                            Last Name
                                        </label>
                                        <Input
                                            type="text"
                                            placeholder="Doe"
                                            value={formData.lastName}
                                            onChange={(e) =>
                                                setFormData({ ...formData, lastName: e.target.value })
                                            }
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Country
                                    </label>
                                    <select
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                        value={selectedCountry}
                                        onChange={(e) => setSelectedCountry(e.target.value)}
                                        required
                                    >
                                        {COUNTRIES.map((country: { code: string; name: string }) => (
                                            <option key={country.code} value={country.code}>
                                                {country.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Address
                                    </label>
                                    <Input
                                        type="text"
                                        placeholder="123 Main Street"
                                        value={formData.address}
                                        onChange={(e) =>
                                            setFormData({ ...formData, address: e.target.value })
                                        }
                                        required
                                    />
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium">
                                            City
                                        </label>
                                        <Input
                                            type="text"
                                            placeholder="Johannesburg"
                                            value={formData.city}
                                            onChange={(e) =>
                                                setFormData({ ...formData, city: e.target.value })
                                            }
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-medium">
                                            Postal Code
                                        </label>
                                        <Input
                                            type="text"
                                            placeholder="2000"
                                            value={formData.postalCode}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    postalCode: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Phone
                                    </label>
                                    <Input
                                        type="tel"
                                        placeholder="+27 12 345 6789"
                                        value={formData.phone}
                                        onChange={(e) =>
                                            setFormData({ ...formData, phone: e.target.value })
                                        }
                                        required
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Delivery Information */}
                        <DeliveryInfo countryCode={selectedCountry} subtotal={subtotal} />

                        {/* Payment Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Payment Method</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800" onClick={() => setPaymentMethod('FLUTTERWAVE')}>
                                        <input
                                            type="radio"
                                            id="flutterwave"
                                            name="payment"
                                            className="h-4 w-4"
                                            checked={paymentMethod === 'FLUTTERWAVE'}
                                            onChange={() => setPaymentMethod('FLUTTERWAVE')}
                                        />
                                        <label htmlFor="flutterwave" className="flex-1 cursor-pointer">
                                            <span className="font-medium">Online Payment (Card/Bank)</span>
                                            <p className="text-xs text-muted-foreground">Secure payment via Flutterwave</p>
                                        </label>
                                    </div>

                                    <div className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800" onClick={() => setPaymentMethod('EFT')}>
                                        <input
                                            type="radio"
                                            id="eft"
                                            name="payment"
                                            className="h-4 w-4"
                                            checked={paymentMethod === 'EFT'}
                                            onChange={() => setPaymentMethod('EFT')}
                                        />
                                        <label htmlFor="eft" className="flex-1 cursor-pointer">
                                            <span className="font-medium">Manual EFT / Bank Transfer</span>
                                            <p className="text-xs text-muted-foreground">Make payment directly to our bank account</p>
                                        </label>
                                    </div>

                                    <div className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800" onClick={() => setPaymentMethod('COD')}>
                                        <input
                                            type="radio"
                                            id="cod"
                                            name="payment"
                                            className="h-4 w-4"
                                            checked={paymentMethod === 'COD'}
                                            onChange={() => setPaymentMethod('COD')}
                                        />
                                        <label htmlFor="cod" className="flex-1 cursor-pointer">
                                            <span className="font-medium">Cash on Delivery</span>
                                            <p className="text-xs text-muted-foreground">Pay when your order arrives (ZAR only)</p>
                                        </label>
                                    </div>
                                    {error && (
                                        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
                                            {error}
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Order Summary */}
                    <div>
                        <Card className="sticky top-24">
                            <CardHeader>
                                <CardTitle>Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {/* Cart Items */}
                                    <div className="space-y-3">
                                        {items.map((item) => (
                                            <div key={item.id} className="flex gap-3">
                                                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                                                    <Image
                                                        src={typeof item.images[0] === 'string' ? item.images[0] : item.images[0]?.url || '/placeholder.png'}
                                                        alt={item.name}
                                                        fill
                                                        className="object-cover"
                                                        sizes="64px"
                                                    />
                                                </div>
                                                <div className="flex-1 text-sm">
                                                    <p className="font-medium line-clamp-1">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-muted-foreground">
                                                        Qty: {item.quantity}
                                                    </p>
                                                    <p className="font-semibold">
                                                        {formatCurrency(item.price * item.quantity)}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t pt-4 space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Subtotal</span>
                                            <span>{formatCurrency(subtotal)}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Shipping</span>
                                            <span>{formatCurrency(shipping)}</span>
                                        </div>
                                        {appliedCoupon && (
                                            <div className="flex justify-between text-sm text-green-600 font-medium">
                                                <span>Discount ({appliedCoupon.code})</span>
                                                <span>-{formatCurrency(discount)}</span>
                                            </div>
                                        )}
                                        <div className="border-t pt-2">
                                            <div className="flex justify-between font-bold">
                                                <span>Total</span>
                                                <span className="text-primary">
                                                    {formatCurrency(total)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Coupon Input */}
                                    <div className="space-y-2 pt-2 border-t">
                                        <label className="text-xs font-semibold uppercase text-muted-foreground">Promo Code</label>
                                        <div className="flex gap-2">
                                            <Input
                                                placeholder="Enter code"
                                                value={couponCode}
                                                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                                className="h-9"
                                            />
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={handleApplyCoupon}
                                                disabled={couponLoading || !couponCode}
                                            >
                                                {couponLoading ? "..." : "Apply"}
                                            </Button>
                                        </div>
                                        {couponError && <p className="text-[10px] text-red-500">{couponError}</p>}
                                        {appliedCoupon && (
                                            <button
                                                type="button"
                                                className="text-[10px] text-red-500 underline"
                                                onClick={() => setAppliedCoupon(null)}
                                            >
                                                Remove coupon
                                            </button>
                                        )}
                                    </div>

                                    <Button type="submit" className="w-full" size="lg">
                                        Place Order
                                    </Button>

                                    <p className="text-xs text-center text-muted-foreground">
                                        By placing your order, you agree to our Terms & Conditions
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </form>
        </div>
    );
}
