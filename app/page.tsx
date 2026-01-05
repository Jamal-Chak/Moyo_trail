import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Tent, Heart, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";
import { categories, getFeaturedProducts } from "@/lib/data/products";

export default function HomePage() {
    const featuredProducts = getFeaturedProducts();

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 lg:py-32">
                <div className="mx-auto max-w-7xl px-4 lg:px-8">
                    <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
                        <div className="flex flex-col justify-center space-y-6">
                            <div className="inline-flex items-center gap-2 rounded-full border bg-background px-4 py-1.5 text-sm font-medium w-fit">
                                <Heart className="h-4 w-4 text-primary" />
                                <span>The Heart of African Adventure</span>
                            </div>
                            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                                Premium Outdoor Gear Built for{" "}
                                <span className="text-primary">African Landscapes</span>
                            </h1>
                            <p className="text-lg text-muted-foreground lg:text-xl">
                                From the Kalahari to Kilimanjaro, equip yourself with gear
                                designed for Africa&apos;s unique terrain, weather, and
                                adventures.
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Button asChild size="lg">
                                    <Link href="/shop">
                                        Shop Now
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                </Button>
                                <Button asChild variant="outline" size="lg">
                                    <Link href="/about">Our Story</Link>
                                </Button>
                            </div>
                        </div>
                        <div className="relative aspect-square lg:aspect-auto">
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20" />
                            <Image
                                src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80"
                                alt="Camping in African wilderness"
                                fill
                                className="rounded-2xl object-cover"
                                priority
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 lg:px-8">
                    <div className="mb-12 text-center">
                        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                            Shop by Category
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Everything you need for your African adventure
                        </p>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {categories.slice(0, 6).map((category) => (
                            <Link
                                key={category.id}
                                href={`/shop?category=${category.slug}`}
                                className="group relative overflow-hidden rounded-lg border transition-all hover:shadow-lg"
                            >
                                <div className="relative aspect-[4/3]">
                                    <Image
                                        src={category.image}
                                        alt={category.name}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                        <h3 className="font-heading text-xl font-bold">
                                            {category.name}
                                        </h3>
                                        <p className="mt-1 text-sm text-white/90">
                                            {category.description}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="bg-muted/50 py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 lg:px-8">
                    <div className="mb-12 text-center">
                        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                            Featured Products
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Handpicked essentials for your next adventure
                        </p>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <Button asChild size="lg" variant="outline">
                            <Link href="/shop">
                                View All Products
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 lg:px-8">
                    <div className="mb-12 text-center">
                        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                            Why Choose MOYO Trail
                        </h2>
                    </div>
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                <Tent className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="mb-2 font-heading text-xl font-bold">
                                African-Tested
                            </h3>
                            <p className="text-muted-foreground">
                                All our gear is tested in real African conditions - from
                                scorching deserts to tropical highlands.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                <Heart className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="mb-2 font-heading text-xl font-bold">
                                Built with Love
                            </h3>
                            <p className="text-muted-foreground">
                                Every product is carefully selected with passion for the African
                                outdoors and adventure.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                <Map className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="mb-2 font-heading text-xl font-bold">
                                Pan-African Shipping
                            </h3>
                            <p className="text-muted-foreground">
                                We deliver across Africa - from Cape to Cairo, supporting
                                adventurers continent-wide.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-primary py-16 text-primary-foreground lg:py-24">
                <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
                    <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                        Ready for Your Next Adventure?
                    </h2>
                    <p className="mt-4 text-lg text-primary-foreground/90">
                        Join thousands of African adventurers who trust MOYO Trail for their
                        outdoor expeditions.
                    </p>
                    <div className="mt-8">
                        <Button
                            asChild
                            size="lg"
                            variant="secondary"
                            className="bg-white text-primary hover:bg-white/90"
                        >
                            <Link href="/shop">
                                Start Shopping
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
