"use client";

import Image from "next/image";
import Link from "next/link";
import { useRecentlyViewed } from "@/lib/hooks/use-recently-viewed";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export function RecentlyViewed() {
    const { products } = useRecentlyViewed();

    if (products.length === 0) return null;

    return (
        <section className="py-12 border-t mt-12">
            <h2 className="text-2xl font-bold mb-8 font-heading">Recently Viewed</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {products.map((product) => (
                    <Card key={product.id} className="group overflow-hidden border-none bg-neutral-50 dark:bg-neutral-900 transition-all hover:bg-white dark:hover:bg-neutral-800 hover:shadow-md">
                        <Link href={`/shop/${product.slug}`}>
                            <div className="relative aspect-square overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <CardContent className="p-3">
                                <h3 className="text-xs font-medium line-clamp-1 group-hover:text-primary transition-colors">
                                    {product.name}
                                </h3>
                                <p className="text-sm font-bold mt-1">
                                    {formatCurrency(product.price, product.currency)}
                                </p>
                            </CardContent>
                        </Link>
                    </Card>
                ))}
            </div>
        </section>
    );
}
