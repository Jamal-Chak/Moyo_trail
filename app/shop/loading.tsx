import { ProductSkeletonGrid } from "@/components/product/product-skeleton";

export default function ShopLoading() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <div className="mb-8">
                <div className="h-10 w-64 animate-pulse rounded bg-muted" />
                <div className="mt-2 h-6 w-96 animate-pulse rounded bg-muted" />
            </div>

            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="h-10 w-full animate-pulse rounded bg-muted sm:max-w-md" />
                <div className="flex items-center gap-4">
                    <div className="h-10 w-48 animate-pulse rounded bg-muted" />
                </div>
            </div>

            <div className="mb-8">
                <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-10 w-24 animate-pulse rounded bg-muted" />
                    ))}
                </div>
            </div>

            <ProductSkeletonGrid />
        </div>
    );
}
