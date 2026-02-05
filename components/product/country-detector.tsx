"use client";

import { useEffect, useState } from "react";
import { MapPin, Truck } from "lucide-react";

interface CountryInfo {
    country: string;
    countryCode: string;
    shippingDays: string;
    currency?: string;
}

const COUNTRY_SHIPPING_INFO: Record<string, { days: string; regions: string[] }> = {
    ZA: { days: "2-3 business days", regions: ["South Africa"] },
    KE: { days: "4-6 business days", regions: ["Kenya", "East Africa"] },
    NG: { days: "5-7 business days", regions: ["Nigeria", "West Africa"] },
    GH: { days: "5-7 business days", regions: ["Ghana", "West Africa"] },
    TZ: { days: "4-6 business days", regions: ["Tanzania", "East Africa"] },
    UG: { days: "4-6 business days", regions: ["Uganda", "East Africa"] },
    RW: { days: "4-6 business days", regions: ["Rwanda", "East Africa"] },
    ET: { days: "5-7 business days", regions: ["Ethiopia", "East Africa"] },
};

export function CountryDetector() {
    const [countryInfo, setCountryInfo] = useState<CountryInfo | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        detectCountry();
    }, []);

    const detectCountry = async () => {
        try {
            // Try IP-based detection first
            const response = await fetch('https://ipapi.co/json/');
            const data = await response.json();

            const countryCode = data.country_code || 'ZA';
            const shippingInfo = COUNTRY_SHIPPING_INFO[countryCode] || COUNTRY_SHIPPING_INFO['ZA'];

            setCountryInfo({
                country: data.country_name || 'South Africa',
                countryCode,
                shippingDays: shippingInfo.days,
                currency: data.currency || 'ZAR',
            });
        } catch (error) {
            // Fallback to default (South Africa)
            setCountryInfo({
                country: 'South Africa',
                countryCode: 'ZA',
                shippingDays: COUNTRY_SHIPPING_INFO['ZA'].days,
                currency: 'ZAR',
            });
        } finally {
            setLoading(false);
        }
    };

    if (loading || !countryInfo) {
        return (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Truck className="h-4 w-4" />
                <span>Checking shipping availability...</span>
            </div>
        );
    }

    return (
        <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
            <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
                <div className="font-medium text-sm">
                    Shipping to {countryInfo.country}
                </div>
                <div className="text-sm text-muted-foreground">
                    Estimated delivery: <span className="font-medium text-foreground">{countryInfo.shippingDays}</span>
                </div>
                <button
                    onClick={detectCountry}
                    className="text-xs text-primary hover:underline"
                >
                    Update location
                </button>
            </div>
        </div>
    );
}
