"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle, Package, Truck, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { trackEvent } from "@/lib/services/analytics";

export default function OrderConfirmationPage() {
    const params = useParams();
    const orderId = params.id as string;
    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchOrder() {
            try {
                const response = await fetch(`/api/orders/${orderId}`);
                if (response.ok) {
                    const data = await response.json();
                    setOrder(data);

                    // Track Purchase
                    trackEvent('PURCHASE', {
                        orderId: data.id,
                        value: data.total,
                        currency: data.currency
                    });
                }
            } catch (error) {
                console.error("Failed to fetch order:", error);
            } finally {
                setLoading(false);
            }
        }

        if (orderId) {
            fetchOrder();
        }
    }, [orderId]);

    if (loading) {
        return (
            <div className="mx-auto max-w-7xl px-4 py-24 text-center lg:px-8">
                <p className="text-muted-foreground">Loading order details...</p>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="mx-auto max-w-7xl px-4 py-24 text-center lg:px-8">
                <h1 className="font-heading text-3xl font-bold">Order not found</h1>
                <p className="mt-2 text-muted-foreground">
                    This order does not exist or has been removed.
                </p>
                <Button asChild className="mt-8" size="lg">
                    <Link href="/shop">Continue Shopping</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
            {/* Success Header */}
            <div className="mb-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle className="h-10 w-10 text-green-600" />
                </div>
                <h1 className="font-heading text-3xl font-bold">
                    Order Confirmed!
                </h1>
                <p className="mt-2 text-muted-foreground">
                    Thank you for your purchase. Your order has been received.
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                    Order #{order.id.slice(0, 8).toUpperCase()}
                </p>
            </div>

            {/* Order Status */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Order Status</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Package className="h-5 w-5 text-primary" />
                            <div>
                                <p className="font-semibold">
                                    {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Payment: {order.paymentStatus.charAt(0) + order.paymentStatus.slice(1).toLowerCase()}
                                </p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-muted-foreground">
                                {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Order Items */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Order Items</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {order.items.map((item: any) => (
                            <div key={item.id} className="flex gap-4">
                                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                                    <Image
                                        src={item.image || "/placeholder.png"}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                        sizes="80px"
                                    />
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        Quantity: {item.quantity}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold">
                                        {formatCurrency(item.price * item.quantity)}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {formatCurrency(item.price)} each
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 space-y-2 border-t pt-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span>{formatCurrency(order.subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Shipping</span>
                            <span>{formatCurrency(order.shippingCost)}</span>
                        </div>
                        <div className="flex justify-between border-t pt-2 font-bold">
                            <span>Total</span>
                            <span className="text-primary">{formatCurrency(order.total)}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Shipping Address</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-start gap-3">
                        <Truck className="h-5 w-5 text-primary" />
                        <div>
                            <p className="font-semibold">{order.address.fullName}</p>
                            <p className="text-sm text-muted-foreground">
                                {order.address.addressLine1}
                            </p>
                            {order.address.addressLine2 && (
                                <p className="text-sm text-muted-foreground">
                                    {order.address.addressLine2}
                                </p>
                            )}
                            <p className="text-sm text-muted-foreground">
                                {order.address.city}, {order.address.postalCode}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                {order.address.country}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Phone: {order.address.phone}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Banking Details for EFT */}
            {order.paymentMethod === 'EFT' && (
                <Card className="mb-6 border-primary/20 bg-primary/5">
                    <CardHeader>
                        <CardTitle className="text-primary">Banking Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="mb-4 text-sm text-muted-foreground">
                            Please make an EFT payment to the following account using your Order ID as reference.
                        </p>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between border-b pb-2">
                                <span className="font-medium">Bank Name:</span>
                                <span>First National Bank</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="font-medium">Account Name:</span>
                                <span>MOYO Trail</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="font-medium">Account Number:</span>
                                <span>62345678901</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="font-medium">Branch Code:</span>
                                <span>250655</span>
                            </div>
                            <div className="flex justify-between font-bold text-primary">
                                <span>Reference:</span>
                                <span>{order.id.slice(0, 8).toUpperCase()}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Next Steps */}
            <Card>
                <CardHeader>
                    <CardTitle>What's Next?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 text-primary" />
                        <div>
                            <p className="font-semibold">Confirmation Email</p>
                            <p className="text-sm text-muted-foreground">
                                A confirmation email has been sent to {order.user.email}
                            </p>
                        </div>
                    </div>
                    {order.paymentMethod === 'EFT' && (
                        <div className="flex items-start gap-3">
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">!</div>
                            <div>
                                <p className="font-semibold">Proof of Payment</p>
                                <p className="text-sm text-muted-foreground">
                                    Please send proof of payment to payments@moyotrail.africa
                                </p>
                            </div>
                        </div>
                    )}
                    <div className="flex items-start gap-3">
                        <Truck className="h-5 w-5 text-primary" />
                        <div>
                            <p className="font-semibold">Shipping Updates</p>
                            <p className="text-sm text-muted-foreground">
                                You'll receive shipping updates via email once your order is {order.paymentMethod === 'EFT' ? 'verified and ' : ''}dispatched
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="mt-8 flex gap-4">
                <Button asChild variant="outline" className="flex-1">
                    <Link href="/shop">Continue Shopping</Link>
                </Button>
                <Button asChild className="flex-1">
                    <Link href="/">Back to Home</Link>
                </Button>
            </div>
        </div>
    );
}
