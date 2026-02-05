import { getWishlistItems } from "@/lib/actions/wishlist";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Heart } from "lucide-react";

export default async function WishlistPage() {
    const wishlistItems = await getWishlistItems();

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <div className="mb-12">
                <h1 className="text-4xl font-bold tracking-tight">Your Wishlist</h1>
                <p className="mt-4 text-neutral-600 dark:text-neutral-400">
                    Keep track of the gear you love.
                </p>
            </div>

            {wishlistItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                    <div className="rounded-full bg-neutral-100 p-6 dark:bg-neutral-800">
                        <Heart className="h-12 w-12 text-neutral-400" />
                    </div>
                    <h2 className="mt-6 text-2xl font-semibold">Your wishlist is empty</h2>
                    <p className="mt-2 text-neutral-500 max-w-sm">
                        Browse our collection and save items you're interested in for later.
                    </p>
                    <Link href="/shop" className="mt-8">
                        <Button size="lg" className="rounded-full px-8">
                            Go to Shop
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {wishlistItems.map((item: any) => {
                        // Adapt the product data for ProductCard
                        const product = {
                            ...item.product,
                            images: item.product.images.map((img: any) => img.url),
                            category: item.product.category.name
                        };
                        return (
                            <ProductCard key={item.id} product={product} />
                        );
                    })}
                </div>
            )}
        </div>
    );
}
