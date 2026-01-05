import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/db'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Package, ArrowLeft } from 'lucide-react'

export default async function OrdersPage() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/auth/login')
    }

    const orders = await prisma.order.findMany({
        where: {
            userId: user.id,
        },
        include: {
            items: true,
            address: true,
        },
        orderBy: {
            createdAt: 'desc',
        },
    })

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <Link href="/account">
                    <Button variant="ghost" className="mb-6">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Account
                    </Button>
                </Link>

                <h1 className="text-4xl font-bold mb-8">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-12 text-center">
                        <Package className="w-16 h-16 mx-auto mb-4 text-neutral-400" />
                        <h2 className="text-2xl font-semibold mb-2">No orders yet</h2>
                        <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                            Start shopping to see your orders here
                        </p>
                        <Link href="/shop">
                            <Button>Browse Products</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-6"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="font-semibold">Order #{order.id.slice(0, 8)}</h3>
                                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                            {new Date(order.createdAt).toLocaleDateString('en-ZA', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                            })}
                                        </p>
                                    </div>
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium ${order.status === 'DELIVERED'
                                            ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                                            : order.status === 'SHIPPED'
                                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                                                : order.status === 'PROCESSING'
                                                    ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
                                                    : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-300'
                                            }`}
                                    >
                                        {order.status}
                                    </span>
                                </div>

                                <div className="space-y-3 mb-4">
                                    {order.items.map((item) => (
                                        <div key={item.id} className="flex items-center gap-4">
                                            {item.image && (
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-16 h-16 rounded object-cover"
                                                />
                                            )}
                                            <div className="flex-1">
                                                <p className="font-medium">{item.name}</p>
                                                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                                    Qty: {item.quantity} × {order.currency} {item.price.toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
                                    <div className="flex justify-between items-center">
                                        <span className="font-semibold">Total</span>
                                        <span className="text-xl font-bold">
                                            {order.currency} {order.total.toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
