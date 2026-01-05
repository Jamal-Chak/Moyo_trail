import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/db'
import { ProductForm } from '@/components/admin/product-form'

export default async function NewProductPage() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/auth/login?redirect=/admin/products/new')
    }

    const categories = await prisma.category.findMany({
        orderBy: {
            name: 'asc',
        },
    })

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Add New Product</h1>
                <p className="text-neutral-600 dark:text-neutral-400">
                    Create a new product in your catalog
                </p>
            </div>

            <ProductForm categories={categories} />
        </div>
    )
}
