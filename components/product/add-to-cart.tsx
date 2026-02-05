"use client";

import { useState } from "react";
import { Check, Minus, Plus, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import { trackEvent } from "@/lib/services/analytics";
// Defining a minimal Product type compatible with the cart store
interface CartProduct {
    id: string;
    name: string;
    price: number;
    currency: string;
    images: string[];
    [key: string]: any;
}

interface AddToCartProps {
    product: CartProduct;
    inStock: boolean;
}

export function AddToCart({ product, inStock }: AddToCartProps) {
    const [quantity, setQuantity] = useState(1);
    const [isAdded, setIsAdded] = useState(false);
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = () => {
        if (!inStock) return;

        // Add item quantity times
        for (let i = 0; i < quantity; i++) {
            addItem(product as any);
        }

        // Track analytics
        trackEvent('ADD_TO_CART', {
            productId: product.id,
            productName: product.name,
            price: product.price,
            currency: product.currency,
            quantity: quantity,
            value: product.price * quantity
        });

        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    const increment = () => setQuantity(q => q + 1);
    const decrement = () => setQuantity(q => q > 1 ? q - 1 : 1);

    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Quantity
                </label>
                <div className="flex items-center rounded-md border border-input bg-background">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-r-none"
                        onClick={decrement}
                        disabled={quantity <= 1 || !inStock}
                    >
                        <Minus className="h-4 w-4" />
                    </Button>
                    <div className="flex h-10 w-12 items-center justify-center border-x border-input text-sm font-medium">
                        {quantity}
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-l-none"
                        onClick={increment}
                        disabled={!inStock}
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="flex flex-1 gap-4">
                <Button
                    onClick={handleAddToCart}
                    disabled={!inStock}
                    size="lg"
                    className="flex-1"
                >
                    {isAdded ? (
                        <>
                            <Check className="mr-2 h-5 w-5" />
                            Added to Cart
                        </>
                    ) : (
                        <>
                            <ShoppingCart className="mr-2 h-5 w-5" />
                            {inStock ? "Add to Cart" : "Out of Stock"}
                        </>
                    )}
                </Button>

                <Button variant="outline" size="lg" className="px-3" title="Add to Wishlist">
                    <Heart className="h-5 w-5" />
                </Button>
            </div>
        </div>
    );
}
