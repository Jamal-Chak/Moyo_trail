"use client";

import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart-store";

interface ProductStickyCTAProps {
    productId: string;
    productName: string;
    price: number;
    currency: string;
    inStock: boolean;
    productSlug: string;
    images: any[];
}

export function ProductStickyCTA({
    productId,
    productName,
    price,
    currency,
    inStock,
    productSlug,
    images,
}: ProductStickyCTAProps) {
    const [isVisible, setIsVisible] = useState(false);
    const addItem = useCartStore((state) => state.addItem);

    useEffect(() => {
        const handleScroll = () => {
            // Show sticky CTA after scrolling 300px
            setIsVisible(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleAddToCart = () => {
        addItem({
            id: productId,
            name: productName,
            price,
            currency,
            slug: productSlug,
            images,
            inStock,
            category: "",
            description: "",
            featured: false,
            quantity: 1,
        } as any);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 p-4 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/80 md:hidden">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
                <div>
                    <p className="text-lg font-bold text-primary">
                        {formatCurrency(price, currency)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        {inStock ? "In Stock" : "Out of Stock"}
                    </p>
                </div>
                <Button
                    onClick={handleAddToCart}
                    disabled={!inStock}
                    size="lg"
                    className="flex-1 max-w-xs"
                >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add to Cart
                </Button>
            </div>
        </div>
    );
}
