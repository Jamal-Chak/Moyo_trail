"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleWishlist, isInWishlist } from "@/lib/actions/wishlist";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface WishlistButtonProps {
    productId: string;
    variant?: "default" | "outline" | "ghost" | "icon";
    className?: string;
    showText?: boolean;
}

export function WishlistButton({
    productId,
    variant = "outline",
    className,
    showText = false
}: WishlistButtonProps) {
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function checkStatus() {
            const status = await isInWishlist(productId);
            setIsWishlisted(status);
            setIsLoading(false);
        }
        checkStatus();
    }, [productId]);

    async function handleToggle(e: React.MouseEvent) {
        e.preventDefault();
        e.stopPropagation();

        const result = await toggleWishlist(productId);

        if (result.error) {
            toast.error(result.error);
        } else {
            setIsWishlisted(result.action === 'added');
            toast.success(result.action === 'added' ? "Added to wishlist" : "Removed from wishlist");
        }
    }

    if (isLoading) {
        return (
            <Button variant={variant === "icon" ? "ghost" : variant as any} size={showText ? "default" : "icon"} className={cn("animate-pulse", className)} disabled>
                <Heart className="h-4 w-4" />
                {showText && <span className="ml-2">Loading...</span>}
            </Button>
        );
    }

    return (
        <Button
            variant={variant === "icon" ? "ghost" : variant as any}
            size={showText ? "default" : "icon"}
            className={cn(
                "transition-all duration-300",
                isWishlisted && variant === "outline" ? "border-red-200 bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 dark:border-red-900/30 dark:bg-red-950/20" : "",
                className
            )}
            onClick={handleToggle}
        >
            <Heart className={cn("h-4 w-4 transition-colors", isWishlisted ? "fill-current text-red-500" : "text-muted-foreground")} />
            {showText && <span className="ml-2">{isWishlisted ? "In Wishlist" : "Wishlist"}</span>}
        </Button>
    );
}
