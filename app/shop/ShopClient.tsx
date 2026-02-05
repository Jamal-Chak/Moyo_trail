"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import { ProductSkeletonGrid } from "@/components/product/product-skeleton";
import { products, categories } from "@/lib/data/products";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { Select } from "@/components/ui/select";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ChevronRight, ChevronDown } from "lucide-react";

const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "name-asc", label: "Name: A to Z" },
    { value: "name-desc", label: "Name: Z to A" },
];

export function ShopClient() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const selectedCategory = searchParams?.get('category') || null;
    const searchQuery = searchParams?.get('q') || "";
    const [sortBy, setSortBy] = useState("featured");
    const [expandedParents, setExpandedParents] = useState<string[]>([]);

    const currentCategory = useMemo(() => {
        return categories.find(c => c.slug === selectedCategory);
    }, [selectedCategory]);

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = products;

        // Filter by category
        if (selectedCategory) {
            // Check if selected category is a parent
            const parentCat = categories.find(c => c.slug === selectedCategory);
            const childCategories = categories.filter(c => c.parentId === selectedCategory).map(c => c.slug);

            if (parentCat && childCategories.length > 0) {
                // It's a parent, show all products in parent and children
                const allRelevantCategories = [selectedCategory, ...childCategories];
                filtered = filtered.filter((p) => allRelevantCategories.includes(p.category));
            } else {
                // It's a subcategory or a flat category
                filtered = filtered.filter((p) => p.category === selectedCategory);
            }
        }

        // Filter by search query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(
                (p) =>
                    p.name.toLowerCase().includes(query) ||
                    p.description.toLowerCase().includes(query)
            );
        }

        // Sort products
        const sorted = [...filtered];
        switch (sortBy) {
            case "price-asc":
                sorted.sort((a, b) => a.price - b.price);
                break;
            case "price-desc":
                sorted.sort((a, b) => b.price - a.price);
                break;
            case "name-asc":
                sorted.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case "name-desc":
                sorted.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case "featured":
            default:
                sorted.sort((a, b) => {
                    if (a.featured && !b.featured) return -1;
                    if (!a.featured && b.featured) return 1;
                    return 0;
                });
        }

        return sorted;
    }, [selectedCategory, searchQuery, sortBy]);

    const handleCategorySelect = (slug: string | null) => {
        const params = new URLSearchParams(searchParams?.toString());
        if (slug) {
            params.set("category", slug);
        } else {
            params.delete("category");
        }
        router.push(`/shop?${params.toString()}`);
    };

    const toggleParent = (id: string) => {
        setExpandedParents(prev =>
            prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
        );
    };

    const selectedCategoryData = selectedCategory
        ? categories.find((c) => c.slug === selectedCategory)
        : null;

    const parentCategories = categories.filter(c => !c.parentId);

    const breadcrumbItems = [
        { label: "Home", href: "/" },
        { label: "Shop", href: "/shop" },
        ...(selectedCategoryData ? [{ label: selectedCategoryData.name }] : []),
    ];

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
            <Breadcrumb items={breadcrumbItems} className="mb-6" />

            <div className="lg:grid lg:grid-cols-4 lg:gap-x-8">
                {/* Desktop Sidebar Filters */}
                <aside className="hidden lg:block">
                    <h2 className="text-lg font-semibold mb-4">Categories</h2>
                    <div className="space-y-4">
                        <button
                            onClick={() => handleCategorySelect(null)}
                            className={`block w-full text-left text-sm transition-colors hover:text-primary ${!selectedCategory ? 'font-bold text-primary' : 'text-foreground'}`}
                        >
                            All Products
                        </button>

                        {parentCategories.map(parent => {
                            const children = categories.filter(c => c.parentId === parent.id);
                            const isExpanded = expandedParents.includes(parent.id) || selectedCategory === parent.slug || children.some(c => c.slug === selectedCategory);

                            return (
                                <div key={parent.id} className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <button
                                            onClick={() => handleCategorySelect(parent.slug)}
                                            className={`text-sm transition-colors hover:text-primary ${selectedCategory === parent.slug ? 'font-bold text-primary' : 'text-foreground'}`}
                                        >
                                            {parent.name}
                                        </button>
                                        {children.length > 0 && (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); toggleParent(parent.id); }}
                                                className="p-1 hover:bg-neutral-100 rounded"
                                            >
                                                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                            </button>
                                        )}
                                    </div>

                                    {isExpanded && children.length > 0 && (
                                        <div className="ml-4 space-y-2 border-l pl-4">
                                            {children.map(child => (
                                                <button
                                                    key={child.id}
                                                    onClick={() => handleCategorySelect(child.slug)}
                                                    className={`block w-full text-left text-xs transition-colors hover:text-primary ${selectedCategory === child.slug ? 'font-bold text-primary' : 'text-neutral-500'}`}
                                                >
                                                    {child.name}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </aside>

                {/* Main Content */}
                <div className="lg:col-span-3">
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex-1 sm:max-w-md">
                            <SearchInput />
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-neutral-500">
                                {filteredAndSortedProducts.length} results
                            </span>
                            <Select
                                value={sortBy}
                                onValueChange={setSortBy}
                                options={sortOptions}
                                placeholder="Sort by"
                                className="w-48"
                            />
                        </div>
                    </div>

                    {/* Mobile Category Filters (Horizontal Scroll) */}
                    <div className="mb-8 lg:hidden overflow-x-auto pb-2">
                        <div className="flex gap-2 w-max">
                            <Button
                                size="sm"
                                variant={selectedCategory === null ? "default" : "outline"}
                                onClick={() => handleCategorySelect(null)}
                            >
                                All
                            </Button>
                            {parentCategories.map((cat) => (
                                <Button
                                    key={cat.id}
                                    size="sm"
                                    variant={selectedCategory === cat.slug ? "default" : "outline"}
                                    onClick={() => handleCategorySelect(cat.slug)}
                                >
                                    {cat.name}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Category Header */}
                    {currentCategory && (
                        <div className="mb-8 p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800">
                            <h1 className="text-3xl font-bold tracking-tight mb-2">{currentCategory.name}</h1>
                            {currentCategory.description && (
                                <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl">
                                    {currentCategory.description}
                                </p>
                            )}
                        </div>
                    )}

                    {filteredAndSortedProducts.length > 0 ? (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredAndSortedProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="py-24 text-center">
                            <p className="text-lg text-neutral-500">
                                No products found matching your criteria.
                            </p>
                            <Button
                                variant="outline"
                                onClick={() => handleCategorySelect(null)}
                                className="mt-4"
                            >
                                Clear All Filters
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function ShopClientPage() {
    return (
        <Suspense fallback={<ProductSkeletonGrid />}>
            <ShopClient />
        </Suspense>
    );
}
