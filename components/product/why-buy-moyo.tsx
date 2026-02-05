"use client";

import { Shield, Truck, HeartHandshake, Headphones } from "lucide-react";

const benefits = [
    {
        icon: Shield,
        title: "Tested for Africa",
        description: "All gear is tested and proven in African climates and conditions.",
    },
    {
        icon: Truck,
        title: "Pan-African Shipping",
        description: "We ship across South Africa, Zimbabwe, Kenya, and Nigeria.",
    },
    {
        icon: HeartHandshake,
        title: "30-Day Returns",
        description: "Not satisfied? Return within 30 days for a full refund.",
    },
    {
        icon: Headphones,
        title: "Local Support",
        description: "Real human support via WhatsApp and email.",
    },
];

export function WhyBuyMoyo() {
    return (
        <div className="rounded-xl border border-green-200 bg-green-50 p-6 dark:border-green-900 dark:bg-green-950/30">
            <h3 className="mb-4 font-heading text-lg font-semibold text-green-900 dark:text-green-100">
                Why Buy From MOYO Trail?
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
                {benefits.map((benefit) => (
                    <div key={benefit.title} className="flex gap-3">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/50">
                            <benefit.icon className="h-5 w-5 text-green-700 dark:text-green-400" />
                        </div>
                        <div>
                            <p className="font-medium text-green-900 dark:text-green-100">
                                {benefit.title}
                            </p>
                            <p className="text-sm text-green-700 dark:text-green-300">
                                {benefit.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
