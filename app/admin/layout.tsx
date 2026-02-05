import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/db'

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/auth/login?redirect=/admin')
    }

    // Check if user has admin role
    const dbUser = await (prisma as any).user.findUnique({
        where: { email: user.email },
        select: { role: true }
    })

    if (!dbUser || dbUser.role !== 'ADMIN') {
        // Redirect non-admin users to unauthorized page
        redirect('/unauthorized')
    }

    return (
        <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
            {/* Admin Header */}
            <header className="border-b bg-white dark:bg-neutral-900">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">MOYO Trail Admin</h1>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                Manage your store
                            </p>
                        </div>
                        <div className="text-sm text-neutral-600 dark:text-neutral-400">
                            {user.email}
                        </div>
                    </div>
                </div>
            </header>

            {/* Admin Navigation */}
            <nav className="border-b bg-white dark:bg-neutral-900">
                <div className="container mx-auto px-4">
                    <div className="flex gap-6">
                        <a
                            href="/admin"
                            className="border-b-2 border-transparent px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
                        >
                            Dashboard
                        </a>
                        <a
                            href="/admin/products"
                            className="border-b-2 border-transparent px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
                        >
                            Products
                        </a>
                        <a
                            href="/admin/orders"
                            className="border-b-2 border-transparent px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
                        >
                            Orders
                        </a>
                        <a
                            href="/admin/inventory"
                            className="border-b-2 border-transparent px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
                        >
                            Inventory
                        </a>
                        <a
                            href="/admin/bundles"
                            className="border-b-2 border-transparent px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition text-orange-500 font-bold"
                        >
                            Bundles
                        </a>
                        <a
                            href="/admin/coupons"
                            className="border-b-2 border-transparent px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
                        >
                            Coupons
                        </a>
                        <a
                            href="/admin/abandoned-carts"
                            className="border-b-2 border-transparent px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
                        >
                            Abandoned
                        </a>
                        <a
                            href="/admin/analytics"
                            className="border-b-2 border-transparent px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition text-primary font-bold"
                        >
                            Intelligence
                        </a>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                {children}
            </main>
        </div>
    )
}
