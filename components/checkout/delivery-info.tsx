"use client";

import { Truck, Clock, Package } from "lucide-react";
import { SHIPPING_RULES, getRegionByCountry, calculateShipping } from "@/lib/shipping";

interface DeliveryInfoProps {
    countryCode: string;
    subtotal: number;
}

const REGION_ESTIMATES: Record<string, string> = {
    ZA: "2-4 business days",
    SADC: "5-10 business days",
    AFRICA: "7-14 business days",
    INTERNATIONAL: "10-21 business days",
};

export function DeliveryInfo({ countryCode, subtotal }: DeliveryInfoProps) {
    const region = getRegionByCountry(countryCode);
    const rule = SHIPPING_RULES[region];
    const shippingCost = calculateShipping(region, subtotal);
    const isFreeShipping = shippingCost === 0;
    const amountToFreeShipping = rule.freeThreshold ? rule.freeThreshold - subtotal : 0;

    return (
        <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
            <h4 className="mb-3 flex items-center gap-2 font-medium">
                <Truck className="h-4 w-4 text-primary" />
                Delivery to {rule.label}
            </h4>

            <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Estimated: <strong className="text-foreground">{REGION_ESTIMATES[region]}</strong></span>
                </div>

                <div className="flex items-center gap-2 text-muted-foreground">
                    <Package className="h-4 w-4" />
                    <span>
                        {isFreeShipping ? (
                            <span className="font-medium text-green-600 dark:text-green-400">
                                ✓ Free shipping on this order!
                            </span>
                        ) : (
                            <>
                                Shipping: <strong className="text-foreground">R{shippingCost}</strong>
                            </>
                        )}
                    </span>
                </div>

                {!isFreeShipping && amountToFreeShipping > 0 && (
                    <p className="mt-2 rounded-md bg-amber-50 p-2 text-xs text-amber-800 dark:bg-amber-900/20 dark:text-amber-300">
                        Add R{amountToFreeShipping.toFixed(0)} more for free shipping!
                    </p>
                )}
            </div>
        </div>
    );
}
