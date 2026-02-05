import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Package, DollarSign, Tag } from 'lucide-react'

export default async function AdminOrdersPage() {
    const session = await getSession()

    if (!session?.userId) {
        redirect('/auth/login?redirect=/admin/orders')
    }

    const user = await prisma.user.findUnique({
        where: { id: session.userId }
    })

    if (!user) {
        redirect('/auth/login?redirect=/admin/orders')
    }

    const orders = await prisma.order.findMany({
        include: {
            items: true,
            user: {
                select: {
                    name: true,
                    email: true,
                },
            },
            address: true,
        },
        orderBy: {
            createdAt: 'desc',
        },
    })

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">Orders</h1>
                <p className="text-neutral-600 dark:text-neutral-400">
                    Manage customer orders and fulfillment
                </p>
            </div>

            {/* Orders Grid */}
            <div className="space-y-4">
                {orders.length === 0 ? (
                    <div className="bg-white dark:bg-neutral-900 rounded-xl shadow p-12 text-center">
                        <Package className="w-16 h-16 mx-auto mb-4 text-neutral-400" />
                        <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
                        <p className="text-neutral-600 dark:text-neutral-400">
                            Orders will appear here when customers make purchases
                        </p>
                    </div>
                ) : (
                    orders.map((order) => (
                        <div
                            key={order.id}
                            className="bg-white dark:bg-neutral-900 rounded-xl shadow p-6"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="text-lg font-semibold mb-1">
                                        Order #{order.id.slice(0, 8)}
                                    </h3>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                        {new Date(order.createdAt).toLocaleDateString('en-ZA', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-medium ${order.status === 'DELIVERED'
                                            ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                                            : order.status === 'SHIPPED'
                                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                                                : order.status === 'PROCESSING'
                                                    ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
                                                    : order.status === 'CANCELLED'
                                                        ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                                                        : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-300'
                                            }`}
                                    >
                                        {order.status}
                                    </span>
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-medium ${order.paymentStatus === 'COMPLETED'
                                            ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                                            : order.paymentStatus === 'PROCESSING'
                                                ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
                                                : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-300'
                                            }`}
                                    >
                                        Payment: {order.paymentStatus}
                                    </span>
                                </div>
                            </div>

                            {/* Customer Info */}
                            <div className="mb-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                                <p className="text-sm font-medium mb-1">Customer</p>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                    {order.user?.name || 'Guest'} • {order.user?.email}
                                </p>
                            </div>

                            {/* Items */}
                            <div className="mb-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                                <p className="text-sm font-medium mb-3">Items ({order.items.length})</p>
                                <div className="space-y-2">
                                    {order.items.map((item) => (
                                        <div key={item.id} className="flex items-center gap-3 text-sm">
                                            {item.image && (
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-10 h-10 rounded object-cover"
                                                />
                                            )}
                                            <div className="flex-1">
                                                <p className="font-medium">{item.name}</p>
                                                <p className="text-neutral-600 dark:text-neutral-400">
                                                    Qty: {item.quantity} × {order.currency} {item.price.toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Shipping Address */}
                            <div className="mb-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                                <p className="text-sm font-medium mb-1">Shipping Address</p>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                    {order.address.fullName}<br />
                                    {order.address.addressLine1}
                                    {order.address.addressLine2 && <>, {order.address.addressLine2}</>}<br />
                                    {order.address.city}, {order.address.postalCode}<br />
                                    {order.address.country}
                                </p>
                            </div>

                            {/* Order Total */}
                            <div className="flex items-center justify-between">
                                <div className="flex gap-4 text-sm">
                                    <div>
                                        <p className="text-neutral-600 dark:text-neutral-400">Subtotal</p>
                                        <p className="font-medium">{order.currency} {order.subtotal.toFixed(2)}</p>
                                    </div>
                                    <div>
                                        <p className="text-neutral-600 dark:text-neutral-400">Shipping</p>
                                        <p className="font-medium">{order.currency} {order.shippingCost.toFixed(2)}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Total</p>
                                    <p className="text-2xl font-bold">
                                        {order.currency} {order.total.toFixed(2)}
                                    </p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex gap-2">
                                <Link href={`/admin/orders/${order.id}`}>
                                    <Button variant="outline" size="sm">
                                        View Details
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
