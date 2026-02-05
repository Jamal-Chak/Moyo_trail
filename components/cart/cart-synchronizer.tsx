"use client";

import { useEffect } from "react";
import { useCartStore } from "@/lib/store/cart-store";

export function CartSynchronizer() {
    const items = useCartStore((state) => state.items);
    // In this app, session might be handled differently, let's check

    useEffect(() => {
        if (items.length === 0) return;

        const syncCart = async () => {
            try {
                await fetch("/api/cart/sync", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        items: items.map(i => ({ id: i.id, quantity: i.quantity })),
                        // We'll let the API handle session-based userId
                    }),
                });
            } catch (error) {
                console.error("Failed to sync cart", error);
            }
        };

        const timer = setTimeout(syncCart, 2000); // Debounce sync by 2 seconds
        return () => clearTimeout(timer);
    }, [items]);

    return null;
}
