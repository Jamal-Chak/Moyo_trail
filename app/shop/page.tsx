"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "@/components/product/product-card";
import { ProductSkeletonGrid } from "@/components/product/product-skeleton";
import { products, categories } from "@/lib/data/products";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { Select } from "@/components/ui/select";
import { Breadcrumb } from "@/components/ui/breadcrumb";

const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "name-asc", label: "Name: A to Z" },
    { value: "name-desc", label: "Name: Z to A" },
];

export default function ShopPage() {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("featured");
    const [isLoading, setIsLoading] = useState(false);

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = products;

        // Filter by category
        if (selectedCategory) {
            filtered = filtered.filter((p) => p.category === selectedCategory);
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

    const selectedCategoryName = selectedCategory
        ? categories.find((c) => c.slug === selectedCategory)?.name
        : null;

    const breadcrumbItems = [
        { label: "Home", href: "/" },
        { label: "Shop", href: "/shop" },
        ...(selectedCategoryName ? [{ label: selectedCategoryName }] : []),
    ];

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            {/* Breadcrumb */}
            <Breadcrumb items={breadcrumbItems} className="mb-6" />

            {/* Header */}
            <div className="mb-8">
                <h1 className="font-heading text-4xl font-bold tracking-tight">
                    {selectedCategoryName || "Shop All Products"}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Premium outdoor gear for African adventures
                </p>
            </div>

            {/* Search and Sort */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1 sm:max-w-md">
                    <SearchInput placeholder="Search products..." />
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                        {filteredAndSortedProducts.length} product
                        {filteredAndSortedProducts.length !== 1 ? "s" : ""}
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

            {/* Category Filters */}
            <div className="mb-8">
                <div className="flex flex-wrap gap-2">
                    <Button
                        variant={selectedCategory === null ? "default" : "outline"}
                        onClick={() => setSelectedCategory(null)}
                    >
                        All Products
                    </Button>
                    {categories.map((category) => (
                        <Button
                            key={category.id}
                            variant={
                                selectedCategory === category.slug ? "default" : "outline"
                            }
                            onClick={() => setSelectedCategory(category.slug)}
                        >
                            {category.name}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
                <ProductSkeletonGrid />
            ) : filteredAndSortedProducts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredAndSortedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="py-12 text-center">
                    <p className="text-lg text-muted-foreground">
                        No products found matching your criteria.
                    </p>
                    <Button
                        variant="outline"
                        onClick={() => {
                            setSearchQuery("");
                            setSelectedCategory(null);
                        }}
                        className="mt-4"
                    >
                        Clear Filters
                    </Button>
                </div>
            )}
        </div>
    );
}
