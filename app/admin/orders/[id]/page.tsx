import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Package, MapPin, CreditCard, User, Printer } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { OrderManagement } from "@/components/admin/order-management";

interface AdminOrderPageProps {
    params: Promise<{ id: string }>;
}

export default async function AdminOrderPage({ params }: AdminOrderPageProps) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/auth/login?redirect=/admin/orders");
    }

    const { id } = await params;

    const order = await prisma.order.findUnique({
        where: { id },
        include: {
            items: true,
            address: true,
            user: {
                select: { name: true, email: true },
            },
        },
    });

    if (!order) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/admin/orders">
                    <Button variant="ghost" size="sm">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Orders
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold">Order #{order.id.slice(0, 8).toUpperCase()}</h1>
                    <p className="text-neutral-600 dark:text-neutral-400">
                        Placed on {new Date(order.createdAt).toLocaleDateString("en-ZA", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </p>
                </div>
                <div className="ml-auto">
                    <Link href={`/admin/orders/${order.id}/packing-slip`} target="_blank">
                        <Button variant="outline">
                            <Printer className="mr-2 h-4 w-4" />
                            Packing Slip
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Order Items */}
                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 font-semibold">
                            <Package className="h-5 w-5" />
                            Order Items
                        </h3>
                        <div className="space-y-4">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
                                    {item.image && (
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-16 w-16 rounded-md object-cover bg-neutral-100"
                                        />
                                    )}
                                    <div className="flex-1">
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {item.quantity} x {formatCurrency(item.price)}
                                        </p>
                                    </div>
                                    <p className="font-semibold">
                                        {formatCurrency(item.price * item.quantity)}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 border-t pt-4 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>{formatCurrency(order.subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Shipping</span>
                                <span>{formatCurrency(order.shippingCost)}</span>
                            </div>
                            <div className="flex justify-between font-bold pt-2 border-t">
                                <span>Total</span>
                                <span className="text-primary">{formatCurrency(order.total)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Status Management */}
                    <OrderManagement order={order} />

                    {/* Customer Info */}
                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 font-semibold">
                            <User className="h-5 w-5" />
                            Customer
                        </h3>
                        <div className="space-y-1">
                            <p className="font-medium">{order.user?.name || "Guest"}</p>
                            <p className="text-sm text-muted-foreground">{order.user?.email}</p>
                        </div>
                    </div>

                    {/* Shipping Address */}
                    {order.address && (
                        <div className="rounded-xl border bg-card p-6 shadow-sm">
                            <h3 className="mb-4 flex items-center gap-2 font-semibold">
                                <MapPin className="h-5 w-5" />
                                Shipping Address
                            </h3>
                            <div className="text-sm space-y-1">
                                <p className="font-medium">{order.address.fullName}</p>
                                <p>{order.address.addressLine1}</p>
                                {order.address.addressLine2 && <p>{order.address.addressLine2}</p>}
                                <p>{order.address.city}, {order.address.postalCode}</p>
                                <p>{order.address.country}</p>
                                {order.address.phone && <p className="mt-2 text-muted-foreground">{order.address.phone}</p>}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
