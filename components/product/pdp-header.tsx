import Link from "next/link";
import { Star } from "lucide-react";

interface PDPHeaderProps {
    title: string;
    brand?: {
        name: string;
        slug: string;
    } | null;
    rating?: number;
    reviewCount?: number;
    sku?: string | null;
}

export function PDPHeader({ title, brand, rating = 0, reviewCount = 0, sku }: PDPHeaderProps) {
    return (
        <div className="space-y-2">
            {brand && (
                <Link
                    href={`/brands/${brand.slug}`}
                    className="text-sm font-medium text-primary hover:underline"
                >
                    {brand.name}
                </Link>
            )}

            <h1 className="font-heading text-3xl font-bold tracking-tight lg:text-4xl text-foreground">
                {title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                    <div className="flex text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`h-4 w-4 ${i < Math.round(rating) ? "fill-current" : "text-muted"
                                    }`}
                            />
                        ))}
                    </div>
                    <span>
                        {rating.toFixed(1)} ({reviewCount} reviews)
                    </span>
                </div>

                {sku && (
                    <>
                        <span className="hidden sm:inline">•</span>
                        <span>SKU: {sku}</span>
                    </>
                )}
            </div>
        </div>
    );
}
