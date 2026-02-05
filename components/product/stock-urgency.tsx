"use client";

import { AlertTriangle, TrendingUp, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface StockUrgencyProps {
    stockQuantity?: number;
    productId: string;
}

export function StockUrgency({ stockQuantity = 100, productId }: StockUrgencyProps) {
    const [viewers, setViewers] = useState(0);
    const [showHighDemand, setShowHighDemand] = useState(false);

    useEffect(() => {
        // Mocking real-time data
        setViewers(Math.floor(Math.random() * 15) + 3);
        setShowHighDemand(Math.random() > 0.6);
    }, [productId]);

    const isLowStock = stockQuantity > 0 && stockQuantity < 10;

    if (!isLowStock && !showHighDemand) return null;

    return (
        <div className="space-y-3 py-2">
            {isLowStock && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-red-700 dark:bg-red-900/20 dark:text-red-400">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span className="text-sm font-medium animate-pulse">
                        Only {stockQuantity} left in stock - order soon!
                    </span>
                </div>
            )}

            {showHighDemand && (
                <div className="flex items-center gap-2 rounded-lg bg-orange-50 p-3 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400">
                    <TrendingUp className="h-4 w-4 shrink-0" />
                    <span className="text-sm font-medium">
                        High demand: {viewers} people are viewing this right now
                    </span>
                </div>
            )}

            {!isLowStock && !showHighDemand && (
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span className="text-xs">
                        {viewers} people purchased this in the last 24 hours
                    </span>
                </div>
            )}
        </div>
    );
}
