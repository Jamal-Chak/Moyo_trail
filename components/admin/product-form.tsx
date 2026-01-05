'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Loader2 } from 'lucide-react'
import Link from 'next/link'

interface ProductFormProps {
    product?: any
    categories: any[]
}

export function ProductForm({ product, categories }: ProductFormProps) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const [formData, setFormData] = useState({
        name: product?.name || '',
        slug: product?.slug || '',
        description: product?.description || '',
        price: product?.price || '',
        currency: product?.currency || 'ZAR',
        categoryId: product?.categoryId || '',
        images: product?.images?.join(',') || '',
        inStock: product?.inStock ?? true,
        featured: product?.featured ?? false,
        specs: JSON.stringify(product?.specs || {}, null, 2),
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const url = product
                ? `/api/admin/products/${product.id}`
                : '/api/admin/products'

            const response = await fetch(url, {
                method: product ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    price: parseFloat(formData.price),
                    images: formData.images.split(',').map((img: string) => img.trim()).filter(Boolean),
                    specs: formData.specs ? JSON.parse(formData.specs) : {},
                }),
            })

            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.error || 'Failed to save product')
            }

            router.push('/admin/products')
            router.refresh()
        } catch (err: any) {
            setError(err.message)
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white dark:bg-neutral-900 rounded-xl shadow p-6">
                <h2 className="text-xl font-semibold mb-6">Product Information</h2>

                <div className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                            Product Name *
                        </label>
                        <input
                            type="text"
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) => {
                                setFormData({
                                    ...formData,
                                    name: e.target.value,
                                    slug: e.target.value
                                        .toLowerCase()
                                        .replace(/[^a-z0-9]+/g, '-')
                                        .replace(/(^-|-$)/g, ''),
                                })
                            }}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                            placeholder="4-Season Expedition Tent"
                        />
                    </div>

                    <div>
                        <label htmlFor="slug" className="block text-sm font-medium mb-2">
                            Slug *
                        </label>
                        <input
                            type="text"
                            id="slug"
                            required
                            value={formData.slug}
                            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                            placeholder="4-season-expedition-tent"
                        />
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-medium mb-2">
                            Description *
                        </label>
                        <textarea
                            id="description"
                            required
                            rows={4}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                            placeholder="Product description..."
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="price" className="block text-sm font-medium mb-2">
                                Price *
                            </label>
                            <input
                                type="number"
                                id="price"
                                required
                                step="0.01"
                                min="0"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                placeholder="1499.99"
                            />
                        </div>

                        <div>
                            <label htmlFor="categoryId" className="block text-sm font-medium mb-2">
                                Category *
                            </label>
                            <select
                                id="categoryId"
                                required
                                value={formData.categoryId}
                                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                            >
                                <option value="">Select a category</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="images" className="block text-sm font-medium mb-2">
                            Image URLs (comma-separated)
                        </label>
                        <textarea
                            id="images"
                            rows={3}
                            value={formData.images}
                            onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                            placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                        />
                    </div>

                    <div>
                        <label htmlFor="specs" className="block text-sm font-medium mb-2">
                            Specifications (JSON)
                        </label>
                        <textarea
                            id="specs"
                            rows={6}
                            value={formData.specs}
                            onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition font-mono text-sm"
                            placeholder='{"weight": "2.5kg", "capacity": "2 people"}'
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={formData.inStock}
                                onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                                className="w-4 h-4 rounded border-neutral-300 text-primary focus:ring-primary"
                            />
                            <span className="text-sm font-medium">In Stock</span>
                        </label>

                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={formData.featured}
                                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                className="w-4 h-4 rounded border-neutral-300 text-primary focus:ring-primary"
                            />
                            <span className="text-sm font-medium">Featured Product</span>
                        </label>
                    </div>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                    <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
            )}

            <div className="flex items-center justify-between">
                <Link href="/admin/products">
                    <Button type="button" variant="outline">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Cancel
                    </Button>
                </Link>

                <Button type="submit" disabled={loading}>
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>{product ? 'Update Product' : 'Create Product'}</>
                    )}
                </Button>
            </div>
        </form>
    )
}
