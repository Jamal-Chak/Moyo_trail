"use client";

import { Globe, Truck, Clock } from "lucide-react";

const shippingCountries = [
    { code: "ZA", name: "South Africa", days: "3-5", flag: "🇿🇦" },
    { code: "ZW", name: "Zimbabwe", days: "7-10", flag: "🇿🇼" },
    { code: "KE", name: "Kenya", days: "7-12", flag: "🇰🇪" },
    { code: "NG", name: "Nigeria", days: "10-14", flag: "🇳🇬" },
];

export function ShippingAvailability() {
    return (
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
            <div className="mb-3 flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                <h4 className="font-medium">Ships To</h4>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
                {shippingCountries.map((country) => (
                    <div
                        key={country.code}
                        className="flex items-center justify-between rounded-lg border border-neutral-200 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-800"
                    >
                        <div className="flex items-center gap-2">
                            <span className="text-lg">{country.flag}</span>
                            <span className="text-sm font-medium">{country.name}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{country.days} days</span>
                        </div>
                    </div>
                ))}
            </div>
            <p className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                <Truck className="h-3 w-3" />
                Free shipping on orders over R1,000 within South Africa
            </p>
        </div>
    );
}
