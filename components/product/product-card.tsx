"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart-store";
import { WishlistButton } from "./wishlist-button";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        addItem(product);
    };

    return (
        <Link href={`/shop/${product.slug}`}>
            <Card className="group overflow-hidden transition-all hover:shadow-lg">
                <div className="relative aspect-square overflow-hidden bg-muted">
                    <Image
                        src={
                            product.images?.[0]
                                ? (typeof product.images[0] === 'string'
                                    ? product.images[0]
                                    : product.images[0].url)
                                : '/placeholder.png'
                        }
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {product.featured && (
                        <Badge className="absolute left-2 top-2 bg-primary">
                            Featured
                        </Badge>
                    )}
                    <div className="absolute right-2 top-2 z-10">
                        <WishlistButton
                            productId={product.id}
                            variant="icon"
                            className="bg-background/80 backdrop-blur-sm hover:bg-background"
                        />
                    </div>
                    {!product.inStock && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                            <Badge variant="destructive" className="text-base px-4 py-2">
                                Out of Stock
                            </Badge>
                        </div>
                    )}
                </div>
                <CardContent className="p-4">
                    <h3 className="font-semibold line-clamp-1 group-hover:text-primary">
                        {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                        {product.description}
                    </p>
                    <p className="mt-2 text-lg font-bold text-primary">
                        {formatCurrency(product.price, product.currency)}
                    </p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                    <Button
                        onClick={handleAddToCart}
                        disabled={!product.inStock}
                        className="w-full"
                        size="sm"
                    >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Add to Cart
                    </Button>
                </CardFooter>
            </Card>
        </Link>
    );
}
