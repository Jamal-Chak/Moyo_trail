"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProductBySlug, products } from "@/lib/data/products";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart-store";
import { ProductCard } from "@/components/product/product-card";

interface ProductPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default function ProductPage({ params }: ProductPageProps) {
    const [isAdded, setIsAdded] = useState(false);
    const resolvedParams = use(params);
    const product = getProductBySlug(resolvedParams.slug);
    const addItem = useCartStore((state) => state.addItem);

    if (!product) {
        notFound();
    }

    const relatedProducts = products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    const handleAddToCart = () => {
        addItem(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
                {/* Product Images */}
                <div className="space-y-4">
                    <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                        <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                    {product.images.length > 1 && (
                        <div className="grid grid-cols-4 gap-4">
                            {product.images.slice(1).map((image, index) => (
                                <div
                                    key={index}
                                    className="relative aspect-square overflow-hidden rounded-lg bg-muted"
                                >
                                    <Image
                                        src={image}
                                        alt={`${product.name} view ${index + 2}`}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 25vw, 12vw"
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className="space-y-6">
                    <div>
                        <h1 className="font-heading text-3xl font-bold tracking-tight lg:text-4xl">
                            {product.name}
                        </h1>
                        <p className="mt-4 text-3xl font-bold text-primary">
                            {formatCurrency(product.price, product.currency)}
                        </p>
                    </div>

                    <div className="prose prose-sm">
                        <p className="text-muted-foreground">{product.description}</p>
                    </div>

                    {product.specs && (
                        <Card>
                            <CardContent className="p-6">
                                <h3 className="mb-4 font-semibold">Specifications</h3>
                                <dl className="space-y-2">
                                    {Object.entries(product.specs).map(([key, value]) => (
                                        <div key={key} className="flex justify-between text-sm">
                                            <dt className="text-muted-foreground">{key}</dt>
                                            <dd className="font-medium">{value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </CardContent>
                        </Card>
                    )}

                    <div className="space-y-4">
                        <Button
                            onClick={handleAddToCart}
                            disabled={!product.inStock}
                            size="lg"
                            className="w-full"
                        >
                            {isAdded ? (
                                <>
                                    <Check className="mr-2 h-5 w-5" />
                                    Added to Cart
                                </>
                            ) : (
                                <>
                                    <ShoppingCart className="mr-2 h-5 w-5" />
                                    {product.inStock ? "Add to Cart" : "Out of Stock"}
                                </>
                            )}
                        </Button>

                        {!product.inStock && (
                            <p className="text-center text-sm text-muted-foreground">
                                This product is currently unavailable
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <div className="mt-24">
                    <h2 className="mb-8 font-heading text-2xl font-bold">
                        Related Products
                    </h2>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {relatedProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// Import use from React
import { use } from "react";
