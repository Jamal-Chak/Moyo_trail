import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface PriceBlockProps {
    price: number;
    discountPrice?: number | null;
    currency: string;
    inStock: boolean;
}

export function PriceBlock({ price, discountPrice, currency, inStock }: PriceBlockProps) {
    const hasDiscount = discountPrice && discountPrice < price;

    return (
        <div className="space-y-4">
            <div className="flex items-baseline gap-4">
                <p className="text-3xl font-bold text-primary">
                    {formatCurrency(hasDiscount ? discountPrice : price, currency)}
                </p>
                {hasDiscount && (
                    <>
                        <p className="text-xl text-muted-foreground line-through decoration-red-500/50">
                            {formatCurrency(price, currency)}
                        </p>
                        <Badge variant="destructive" className="ml-auto sm:ml-0">
                            {Math.round(((price - discountPrice) / price) * 100)}% OFF
                        </Badge>
                    </>
                )}
            </div>

            <div className="flex items-center gap-2">
                <div className={`h-2.5 w-2.5 rounded-full ${inStock ? "bg-green-500" : "bg-red-500"}`} />
                <span className="text-sm font-medium text-muted-foreground">
                    {inStock ? "In Stock & Ready to Ship" : "Currently Out of Stock"}
                </span>
            </div>
        </div>
    );
}
