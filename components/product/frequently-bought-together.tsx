"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart-store";

interface BundleProduct {
    id: string;
    name: string;
    slug: string;
    price: number;
    currency: string;
    images: Array<{ url: string; altText?: string | null | undefined }>;
    inStock: boolean;
}

interface FrequentlyBoughtTogetherProps {
    mainProduct: BundleProduct;
    suggestedProducts: BundleProduct[];
}

export function FrequentlyBoughtTogether({ mainProduct, suggestedProducts }: FrequentlyBoughtTogetherProps) {
    const addItem = useCartStore((state) => state.addItem);
    const [selectedProducts, setSelectedProducts] = useState<Set<string>>(
        new Set([mainProduct.id, ...suggestedProducts.slice(0, 2).map(p => p.id)])
    );

    // Only show if we have suggested products
    if (!suggestedProducts || suggestedProducts.length === 0) {
        return null;
    }

    const allProducts = [mainProduct, ...suggestedProducts.slice(0, 2)];

    const rawTotal = allProducts
        .filter(p => selectedProducts.has(p.id))
        .reduce((sum, p) => sum + p.price, 0);

    // Apply bundle discount if 3 or more items are selected
    const bundleDiscount = selectedProducts.size >= 3 ? 0.05 : 0;
    const totalPrice = rawTotal * (1 - bundleDiscount);
    const savings = rawTotal - totalPrice;

    const toggleProduct = (productId: string) => {
        if (productId === mainProduct.id) return; // Main product always selected

        const newSelected = new Set(selectedProducts);
        if (newSelected.has(productId)) {
            newSelected.delete(productId);
        } else {
            newSelected.add(productId);
        }
        setSelectedProducts(newSelected);
    };

    const handleAddAllToCart = () => {
        allProducts
            .filter(p => selectedProducts.has(p.id) && p.inStock)
            .forEach(product => {
                addItem({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    currency: product.currency,
                    images: product.images.map(img => img.url),
                    slug: product.slug,
                    category: '',
                    description: '',
                    inStock: product.inStock,
                    featured: false,
                });
            });
    };

    return (
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-background">
            <CardContent className="p-6">
                <div className="mb-6">
                    <h3 className="text-xl font-bold">Frequently Bought Together</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                        Complete your adventure setup
                    </p>
                </div>

                <div className="space-y-4">
                    {/* Product List */}
                    {allProducts.map((product, index) => (
                        <div key={product.id}>
                            <div className="flex items-start gap-4">
                                {/* Checkbox */}
                                <div className="pt-1">
                                    <Checkbox
                                        checked={selectedProducts.has(product.id)}
                                        onCheckedChange={() => toggleProduct(product.id)}
                                        disabled={product.id === mainProduct.id || !product.inStock}
                                    />
                                </div>

                                {/* Product Image */}
                                <Link
                                    href={`/shop/${product.slug}`}
                                    className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border bg-muted"
                                >
                                    <Image
                                        src={product.images[0]?.url || '/placeholder.png'}
                                        alt={product.images[0]?.altText || product.name}
                                        fill
                                        className="object-cover"
                                        sizes="80px"
                                    />
                                </Link>

                                {/* Product Info */}
                                <div className="flex-1 min-w-0">
                                    <Link
                                        href={`/shop/${product.slug}`}
                                        className="font-medium hover:text-primary transition-colors line-clamp-2"
                                    >
                                        {product.name}
                                        {product.id === mainProduct.id && (
                                            <span className="ml-2 text-xs text-primary">(This item)</span>
                                        )}
                                    </Link>
                                    <div className="mt-1 flex items-center gap-2">
                                        <span className="font-semibold text-primary">
                                            {formatCurrency(product.price, product.currency)}
                                        </span>
                                        {!product.inStock && (
                                            <span className="text-xs text-destructive">Out of stock</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Plus Icon between products */}
                            {index < allProducts.length - 1 && (
                                <div className="flex justify-center my-3">
                                    <div className="rounded-full bg-muted p-1">
                                        <Plus className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="mt-6 pt-6 border-t">
                    <div className="flex items-baseline justify-between mb-4">
                        <span className="text-sm text-muted-foreground">
                            Total for {selectedProducts.size} {selectedProducts.size === 1 ? 'item' : 'items'}
                        </span>
                        <div className="text-right">
                            {savings > 0 && (
                                <div className="text-sm text-muted-foreground line-through">
                                    {formatCurrency(rawTotal, mainProduct.currency)}
                                </div>
                            )}
                            <div className="text-2xl font-bold text-primary">
                                {formatCurrency(totalPrice, mainProduct.currency)}
                            </div>
                            {savings > 0 && (
                                <div className="text-sm text-green-600">
                                    Save {formatCurrency(savings, mainProduct.currency)}
                                </div>
                            )}
                        </div>
                    </div>

                    <Button
                        onClick={handleAddAllToCart}
                        size="lg"
                        className="w-full"
                        disabled={selectedProducts.size === 0}
                    >
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Add Selected to Cart
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
