import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { Package, ShoppingCart, DollarSign, Users } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function AdminDashboard() {
    const session = await getSession()

    if (!session?.userId) {
        redirect('/auth/login?redirect=/admin')
    }

    const user = await prisma.user.findUnique({
        where: { id: session.userId },
        select: { email: true, name: true } // Add other fields if needed, or simple check
    })

    if (!user) {
        redirect('/auth/login?redirect=/admin')
    }

    // Get stats
    const [productCount, orderCount, totalRevenue, recentOrders, inventoryStats, lowStockProducts] = await Promise.all([
        prisma.product.count(),
        prisma.order.count(),
        prisma.order.aggregate({
            _sum: {
                total: true,
            },
            where: {
                paymentStatus: 'COMPLETED',
            },
        }),
        prisma.order.findMany({
            take: 5,
            orderBy: {
                createdAt: 'desc',
            },
            include: {
                items: true,
                user: {
                    select: {
                        name: true,
                        email: true,
                    },
                },
            },
        }),
        prisma.inventory.aggregate({
            _sum: {
                quantity: true,
            },
        }),
        prisma.inventory.findMany({
            where: {
                quantity: {
                    lt: 10,
                },
            },
            include: {
                product: {
                    select: {
                        name: true,
                    },
                },
            },
            take: 5,
        }),
    ])

    const revenue = totalRevenue._sum.total || 0
    const totalStock = inventoryStats._sum.quantity || 0

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                <p className="text-neutral-600 dark:text-neutral-400">
                    Overview of your store
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="bg-white dark:bg-neutral-900 rounded-xl shadow p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                            <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{productCount}</h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Products</p>
                </div>

                <div className="bg-white dark:bg-neutral-900 rounded-xl shadow p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20">
                            <ShoppingCart className="w-6 h-6 text-green-600 dark:text-green-400" />
                        </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{orderCount}</h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Orders</p>
                </div>

                <div className="bg-white dark:bg-neutral-900 rounded-xl shadow p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-lg bg-yellow-100 dark:bg-yellow-900/20">
                            <DollarSign className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                        </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-1">R {revenue.toFixed(2)}</h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Revenue</p>
                </div>

                <div className="bg-white dark:bg-neutral-900 rounded-xl shadow p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/20">
                            <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                        </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{totalStock}</h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Stock</p>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
                {/* Recent Orders */}
                <div className="bg-white dark:bg-neutral-900 rounded-xl shadow">
                    <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold">Recent Orders</h2>
                            <Link href="/admin/orders">
                                <Button variant="outline" size="sm">View All</Button>
                            </Link>
                        </div>
                    </div>
                    <div className="p-6">
                        {recentOrders.length === 0 ? (
                            <p className="text-center text-neutral-500 py-8">No orders yet</p>
                        ) : (
                            <div className="space-y-4">
                                {recentOrders.map((order) => (
                                    <div
                                        key={order.id}
                                        className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-800 rounded-lg"
                                    >
                                        <div>
                                            <p className="font-semibold">Order #{order.id.slice(0, 8)}</p>
                                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                                {order.user?.email} • {order.items.length} items
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold">{order.currency} {order.total.toFixed(2)}</p>
                                            <p className={`text-sm ${order.status === 'DELIVERED'
                                                ? 'text-green-600'
                                                : order.status === 'PROCESSING'
                                                    ? 'text-blue-600'
                                                    : 'text-yellow-600'
                                                }`}>
                                                {order.status}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Low Stock Alerts */}
                <div className="bg-white dark:bg-neutral-900 rounded-xl shadow">
                    <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold">Low Stock Alerts</h2>
                            <Link href="/admin/products">
                                <Button variant="outline" size="sm">Manage Stock</Button>
                            </Link>
                        </div>
                    </div>
                    <div className="p-6">
                        {lowStockProducts.length === 0 ? (
                            <p className="text-center text-neutral-500 py-8">All items well stocked</p>
                        ) : (
                            <div className="space-y-4">
                                {lowStockProducts.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-800 rounded-lg bg-orange-50 dark:bg-orange-950/20 shadow-sm"
                                    >
                                        <div>
                                            <p className="font-semibold text-orange-800 dark:text-orange-200">{item.product.name}</p>
                                            <p className="text-sm text-orange-600 dark:text-orange-400">
                                                Quantity remaining: <span className="font-bold">{item.quantity}</span>
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <Link href={`/admin/products/${item.productId}`}>
                                                <Button variant="ghost" size="sm" className="text-orange-700 dark:text-orange-300">Update</Button>
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
