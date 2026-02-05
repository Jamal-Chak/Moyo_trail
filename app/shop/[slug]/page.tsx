import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ProductCard } from "@/components/product/product-card";
import { PDPHeader } from "@/components/product/pdp-header";
import { ImageGallery } from "@/components/product/image-gallery";
import { PriceBlock } from "@/components/product/price-block";
import { AddToCart } from "@/components/product/add-to-cart";
import { ProductInfo } from "@/components/product/product-info";
import { ReviewsSection } from "@/components/product/reviews-section";
import { ProductTrust } from "@/components/product/product-trust";
import { ProductStickyCTA } from "@/components/product/product-sticky-cta";
import { ProductHighlights } from "@/components/product/product-highlights";
import { ProductBadges } from "@/components/product/product-badges";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { FrequentlyBoughtTogether } from "@/components/product/frequently-bought-together";
import { CountryDetector } from "@/components/product/country-detector";
import { WishlistButton } from "@/components/product/wishlist-button";
import { WhatsAppContact } from "@/components/product/whatsapp-contact";
import { WhyBuyMoyo } from "@/components/product/why-buy-moyo";
import { ShippingAvailability } from "@/components/product/shipping-availability";
import { StockUrgency } from "@/components/product/stock-urgency";
import { RecentlyViewedTracker } from "@/components/product/recently-viewed-tracker";
import { NetworkStatus } from "@/components/network-status";
import { getProductBySlug, getRelatedProducts, getSuggestedProducts } from "@/lib/db/product-queries";
import type { GalleryImage, CartProduct, BundleProduct } from "@/lib/types/common";

interface ProductPageProps {
    params: Promise<{
        slug: string;
    }>;
}

// Generate Metadata for SEO
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { slug } = await params;
    const product = await getProductBySlug(slug);

    if (!product) {
        return {
            title: "Product Not Found | Moyo Trail",
        };
    }

    const title = `${product.name} | Moyo Trail`;
    const description = product.shortDescription || product.description?.substring(0, 160) || '';
    const mainImage: string = product.images?.[0]?.url ?? "/placeholder.png";

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            images: [mainImage],
        },
    };
}

// Main Product Page Component
export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params;

    // Fetch product with all relations using typed query
    const product = await getProductBySlug(slug);

    if (!product) {
        return notFound();
    }

    // Calculate ratings
    const averageRating = product.reviews?.length
        ? product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length
        : 0;

    // Get related and suggested products
    const [relatedProducts, suggestedProducts] = await Promise.all([
        getRelatedProducts(product.id, product.categoryId, product.price),
        getSuggestedProducts(product.id, product.categoryId, product.price),
    ]);

    // Convert images for gallery
    const galleryImages: GalleryImage[] = product.images?.map((img) => ({
        id: img.id,
        url: img.url,
        altText: img.altText || product.name,
        type: img.type || 'image',
    })) || [{
        id: "fallback",
        url: "/placeholder.png",
        altText: product.name,
        type: "image"
    }];

    // Map to CartProduct type
    const cartProduct: CartProduct = {
        id: product.id,
        name: product.name,
        price: product.price,
        currency: product.currency,
        images: galleryImages.map((img) => img.url),
        slug: product.slug,
        category: product.category?.name || '',
        description: product.description || '',
        inStock: product.inStock,
        featured: product.featured,
    };

    // Map suggested products for Frequently Bought Together
    const bundleProducts: BundleProduct[] = suggestedProducts.map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        price: p.price,
        currency: p.currency,
        images: p.images || [],
        inStock: p.inStock,
    }));

    const mainBundleProduct: BundleProduct = {
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        currency: product.currency,
        images: galleryImages,
        inStock: product.inStock,
    };

    // Product highlights for quick scanning
    const productHighlights = [
        "Designed and tested for African conditions",
        "UV-resistant and weather-proof materials",
        "Easy setup with detailed instructions",
        "Backed by 30-day return guarantee",
    ];

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        image: product.images.map(img => img.url),
        description: product.description,
        sku: product.sku,
        brand: {
            '@type': 'Brand',
            name: product.brand?.name || 'MOYO Trail',
        },
        offers: {
            '@type': 'Offer',
            url: `${process.env.NEXT_PUBLIC_SITE_URL}/shop/${product.slug}`,
            priceCurrency: product.currency,
            price: product.price,
            availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            seller: {
                '@type': 'Organization',
                name: 'MOYO Trail',
            },
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {/* Network Status Banner */}
            <NetworkStatus />

            <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
                <Breadcrumb
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Shop", href: "/shop" },
                        ...(product.category ? [{ label: product.category.name, href: `/shop?category=${product.category.slug}` }] : []),
                        { label: product.name }
                    ]}
                    className="mb-8"
                />
                <div className="grid gap-x-8 gap-y-10 lg:grid-cols-2">
                    {/* Left Column: Images */}
                    <ImageGallery
                        images={galleryImages}
                        productName={product.name}
                    />

                    {/* Right Column: Info - REORGANIZED FOR CONVERSION */}
                    <div className="space-y-6">
                        {/* Product Title & Brand */}
                        <PDPHeader
                            title={product.name}
                            brand={product.brand}
                            rating={averageRating}
                            reviewCount={product.reviews?.length || 0}
                            sku={product.sku}
                        />

                        {/* Trust Badges - Above fold */}
                        <ProductBadges />

                        {/* Price & Stock - PRIORITY POSITION */}
                        <PriceBlock
                            price={product.price}
                            discountPrice={product.discountPrice}
                            currency={product.currency}
                            inStock={product.inStock}
                        />

                        <StockUrgency
                            productId={product.id}
                            stockQuantity={(product as any).inventory?.quantity}
                        />

                        {/* Add to Cart & Wishlist */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="flex-1">
                                <AddToCart
                                    product={cartProduct}
                                    inStock={product.inStock}
                                />
                            </div>
                            <WishlistButton
                                productId={product.id}
                                variant="outline"
                                showText
                                className="h-[52px] sm:w-auto w-full"
                            />
                        </div>

                        {/* Quick Highlights - Scannable */}
                        <ProductHighlights highlights={productHighlights} />

                        {/* Short Description (if available) */}
                        {product.shortDescription && (
                            <p className="text-muted-foreground">
                                {product.shortDescription}
                            </p>
                        )}

                        {/* Trust Signals Block */}
                        <ProductTrust />

                        {/* Country-Specific Shipping */}
                        <CountryDetector />

                        {/* WhatsApp Contact */}
                        <div className="pt-2">
                            <WhatsAppContact
                                productName={product.name}
                                productUrl={`${process.env.NEXT_PUBLIC_SITE_URL || ''}/shop/${product.slug}`}
                            />
                        </div>

                        {/* Why Buy From MOYO Trail */}
                        <WhyBuyMoyo />

                        {/* Shipping Countries */}
                        <ShippingAvailability />
                    </div>
                </div>

                {/* Product Details - Below fold */}
                <div className="mt-12">
                    <ProductInfo
                        shortDescription={product.shortDescription}
                        description={product.description}
                        specs={product.specs}
                        shippingInfo={(product as any).shippingInfo}
                        returnInfo={(product as any).returnInfo}
                    />
                </div>

                {/* Frequently Bought Together - NEW */}
                {bundleProducts.length > 0 && (
                    <div className="mt-12">
                        <FrequentlyBoughtTogether
                            mainProduct={mainBundleProduct}
                            suggestedProducts={bundleProducts}
                        />
                    </div>
                )}

                {/* Reviews Section */}
                <div className="mt-16 border-t pt-16">
                    <ReviewsSection
                        reviews={product.reviews || []}
                        productId={product.id}
                    />
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-24 border-t pt-16">
                        <h2 className="mb-8 font-heading text-2xl font-bold">
                            Related Products
                        </h2>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {relatedProducts.map((related) => {
                                const productForCard = {
                                    ...related,
                                    category: related.category.name,
                                    images: related.images.map(img => img.url),
                                };
                                return (
                                    <ProductCard key={related.id} product={productForCard as any} />
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Sticky Mobile CTA */}
                <ProductStickyCTA
                    productId={product.id}
                    productName={product.name}
                    price={product.price}
                    currency={product.currency}
                    inStock={product.inStock}
                    productSlug={product.slug}
                    images={galleryImages}
                />
            </div>
        </>
    );
}
