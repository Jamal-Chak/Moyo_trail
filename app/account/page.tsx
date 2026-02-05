import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { User, Package, MapPin, LogOut } from 'lucide-react'
import { logout } from '../auth/actions'

export default async function AccountPage() {
    const session = await getSession()

    if (!session?.userId) {
        redirect('/auth/login')
    }

    const user = await prisma.user.findUnique({
        where: { id: session.userId }
    })

    if (!user) {
        redirect('/auth/login')
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-8">My Account</h1>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Profile Card */}
                    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-6">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                                <User className="w-8 h-8 text-primary" />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold">
                                    {user.name || 'User'}
                                </h2>
                                <p className="text-neutral-600 dark:text-neutral-400">
                                    {user.email}
                                </p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <Link href="/account/profile">
                                <Button variant="outline" className="w-full justify-start">
                                    <User className="mr-2 h-4 w-4" />
                                    Edit Profile
                                </Button>
                            </Link>
                            <form action={logout as any}>
                                <Button
                                    type="submit"
                                    variant="outline"
                                    className="w-full justify-start text-red-600 hover:text-red-700"
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Sign Out
                                </Button>
                            </form>
                        </div>
                    </div>

                    {/* Orders Card */}
                    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <Package className="w-6 h-6 text-primary" />
                            <h2 className="text-xl font-semibold">My Orders</h2>
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                            View and track your orders
                        </p>
                        <Link href="/account/orders">
                            <Button className="w-full">View Orders</Button>
                        </Link>
                    </div>

                    {/* Addresses Card */}
                    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <MapPin className="w-6 h-6 text-primary" />
                            <h2 className="text-xl font-semibold">Addresses</h2>
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                            Manage your delivery addresses
                        </p>
                        <Link href="/account/addresses">
                            <Button variant="outline" className="w-full">
                                Manage Addresses
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
