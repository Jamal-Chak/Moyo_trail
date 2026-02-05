import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import prisma from '@/lib/prisma';
import { ProductForm } from '@/components/admin/product-form';

export default async function EditProductPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect('/auth/login?redirect=/admin/products');
    }

    const [product, categories] = await Promise.all([
        prisma.product.findUnique({
            where: { id },
            include: {
                category: true,
                inventory: true,
            },
        }),
        prisma.category.findMany({
            orderBy: {
                name: 'asc',
            },
        }),
    ]);

    if (!product) {
        redirect('/admin/products');
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Edit Product</h1>
                <p className="text-neutral-600 dark:text-neutral-400">
                    Update product information
                </p>
            </div>

            <ProductForm product={product} categories={categories} />
        </div>
    );
}
