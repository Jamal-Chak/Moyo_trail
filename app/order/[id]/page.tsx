import { notFound } from "next/navigation";
import { Metadata } from "next";
import prisma from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { Package, Truck, CheckCircle, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface OrderPageProps {
    params: Promise<{ id: string }>;
}

const statusSteps = [
    { status: "PENDING", label: "Order Placed", icon: Clock },
    { status: "PROCESSING", label: "Processing", icon: Package },
    { status: "SHIPPED", label: "Shipped", icon: Truck },
    { status: "DELIVERED", label: "Delivered", icon: CheckCircle },
];

export async function generateMetadata({ params }: OrderPageProps): Promise<Metadata> {
    const { id } = await params;
    return {
        title: `Order #${id.slice(0, 8)} | MOYO Trail`,
        description: "Track your MOYO Trail order",
    };
}

export default async function OrderPage({ params }: OrderPageProps) {
    const { id } = await params;

    const order = await prisma.order.findUnique({
        where: { id },
        include: {
            items: true,
            address: true,
            user: {
                select: { email: true, name: true },
            },
        },
    });

    if (!order) {
        return notFound();
    }

    const currentStepIndex = statusSteps.findIndex((s) => s.status === order.status);

    return (
        <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
            <div className="mb-8 text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                    <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h1 className="font-heading text-3xl font-bold">Order Confirmed</h1>
                <p className="mt-2 text-muted-foreground">
                    Thank you for your order! We'll send you updates via email.
                </p>
            </div>

            {/* Order Info */}
            <div className="mb-8 rounded-xl border bg-card p-6">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted-foreground">Order ID</p>
                        <p className="font-mono font-semibold">{order.id.slice(0, 8).toUpperCase()}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-muted-foreground">Order Date</p>
                        <p className="font-medium">
                            {new Date(order.createdAt).toLocaleDateString("en-ZA", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </p>
                    </div>
                </div>

                {/* Status Timeline */}
                <div className="mb-6">
                    <h3 className="mb-4 font-semibold">Order Status</h3>
                    <div className="flex items-center justify-between">
                        {statusSteps.map((step, index) => {
                            const isActive = index <= currentStepIndex;
                            const isCurrent = index === currentStepIndex;
                            const Icon = step.icon;

                            return (
                                <div key={step.status} className="flex flex-1 flex-col items-center">
                                    <div
                                        className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${isActive
                                                ? "border-green-500 bg-green-500 text-white"
                                                : "border-neutral-300 bg-white text-neutral-400 dark:border-neutral-600 dark:bg-neutral-800"
                                            } ${isCurrent ? "ring-4 ring-green-200 dark:ring-green-900" : ""}`}
                                    >
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <p
                                        className={`mt-2 text-xs font-medium ${isActive ? "text-foreground" : "text-muted-foreground"
                                            }`}
                                    >
                                        {step.label}
                                    </p>
                                    {index < statusSteps.length - 1 && (
                                        <div
                                            className={`absolute mt-5 h-0.5 w-12 -translate-y-5 translate-x-12 ${index < currentStepIndex
                                                    ? "bg-green-500"
                                                    : "bg-neutral-300 dark:bg-neutral-600"
                                                }`}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Shipping Address */}
                {order.address && (
                    <div className="border-t pt-4">
                        <h3 className="mb-2 flex items-center gap-2 font-semibold">
                            <MapPin className="h-4 w-4" />
                            Shipping Address
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            {order.address.fullName}<br />
                            {order.address.addressLine1}<br />
                            {order.address.city}, {order.address.postalCode}<br />
                            {order.address.country}
                        </p>
                    </div>
                )}
            </div>

            {/* Order Items */}
            <div className="mb-8 rounded-xl border bg-card p-6">
                <h3 className="mb-4 font-semibold">Order Items</h3>
                <div className="space-y-4">
                    {order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4">
                            <div className="h-16 w-16 flex-shrink-0 rounded-lg bg-neutral-100 dark:bg-neutral-800" />
                            <div className="flex-1">
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                            </div>
                            <p className="font-semibold">{formatCurrency(item.price * item.quantity)}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-4 border-t pt-4">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>{formatCurrency(order.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span>{formatCurrency(order.shippingCost)}</span>
                    </div>
                    <div className="mt-2 flex justify-between border-t pt-2 font-bold">
                        <span>Total</span>
                        <span className="text-primary">{formatCurrency(order.total)}</span>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 sm:flex-row">
                <Link href="/shop" className="flex-1">
                    <Button variant="outline" className="w-full">
                        Continue Shopping
                    </Button>
                </Link>
                <Link href="/contact" className="flex-1">
                    <Button className="w-full">
                        Need Help?
                    </Button>
                </Link>
            </div>
        </div>
    );
}
