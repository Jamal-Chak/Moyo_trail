"use client";

import { useEffect, useState } from "react";

export interface RecentProduct {
    id: string;
    name: string;
    price: number;
    slug: string;
    image: string;
    currency: string;
}

const STORAGE_KEY = 'moyo-recently-viewed';

export function useRecentlyViewed() {
    const [products, setProducts] = useState<RecentProduct[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            setProducts(JSON.parse(stored));
        }
    }, []);

    const addProduct = (product: RecentProduct) => {
        setProducts(prev => {
            const filtered = prev.filter(p => p.id !== product.id);
            const updated = [product, ...filtered].slice(0, 8);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            return updated;
        });
    };

    return { products, addProduct };
}
