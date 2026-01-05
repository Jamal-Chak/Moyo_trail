export function ProductSkeleton() {
    return (
        <div className="group animate-pulse">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-muted" />
            <div className="mt-4 space-y-2">
                <div className="h-4 w-3/4 rounded bg-muted" />
                <div className="h-4 w-1/2 rounded bg-muted" />
                <div className="h-6 w-1/4 rounded bg-muted" />
            </div>
        </div>
    );
}

export function ProductSkeletonGrid({ count = 8 }: { count?: number }) {
    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: count }).map((_, i) => (
                <ProductSkeleton key={i} />
            ))}
        </div>
    );
}
