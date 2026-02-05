"use client";

import { useEffect } from "react";
import { RecentProduct, useRecentlyViewed } from "@/lib/hooks/use-recently-viewed";
import { RecentlyViewed } from "./recently-viewed";

interface RecentlyViewedTrackerProps {
    product: RecentProduct;
}

export function RecentlyViewedTracker({ product }: RecentlyViewedTrackerProps) {
    const { addProduct } = useRecentlyViewed();

    useEffect(() => {
        if (product && product.id) {
            addProduct(product);
        }
    }, [product.id]);

    return <RecentlyViewed />;
}
