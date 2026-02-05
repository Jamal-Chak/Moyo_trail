"use client";

interface ProductJsonLdProps {
    product: {
        id: string;
        name: string;
        description: string | null;
        price: number;
        compareAtPrice: number | null;
        images: { url: string | null }[];
        sku: string | null;
        brand: { name: string } | null;
        category: { name: string } | null;
        inStock: boolean;
        reviews: { rating: number }[];
    };
    url: string;
}

export function ProductJsonLd({ product, url }: ProductJsonLdProps) {
    const averageRating = product.reviews?.length
        ? product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length
        : null;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description || undefined,
        image: product.images
            .filter(img => img.url)
            .map(img => img.url),
        sku: product.sku || product.id,
        brand: product.brand ? {
            "@type": "Brand",
            name: product.brand.name,
        } : undefined,
        category: product.category?.name,
        offers: {
            "@type": "Offer",
            url,
            priceCurrency: "ZAR",
            price: product.price,
            priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days
            availability: product.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            seller: {
                "@type": "Organization",
                name: "MOYO Trail",
            },
        },
        ...(averageRating && product.reviews.length > 0 && {
            aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: averageRating.toFixed(1),
                reviewCount: product.reviews.length,
                bestRating: "5",
                worstRating: "1",
            },
        }),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}

interface OrganizationJsonLdProps {
    url: string;
}

export function OrganizationJsonLd({ url }: OrganizationJsonLdProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "MOYO Trail",
        description: "Premium outdoor and camping gear for African adventures",
        url,
        logo: `${url}/logo.png`,
        sameAs: [
            "https://facebook.com/moyotrail",
            "https://instagram.com/moyotrail",
            "https://twitter.com/moyotrail",
        ],
        contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: "support@moyotrail.co.za",
            availableLanguage: ["English"],
        },
        address: {
            "@type": "PostalAddress",
            addressLocality: "Johannesburg",
            addressCountry: "ZA",
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}

interface BreadcrumbJsonLdProps {
    items: { name: string; url: string }[];
}

export function BreadcrumbJsonLd({ items }: BreadcrumbJsonLdProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}

interface WebsiteJsonLdProps {
    url: string;
}

export function WebsiteJsonLd({ url }: WebsiteJsonLdProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "MOYO Trail",
        url,
        potentialAction: {
            "@type": "SearchAction",
            target: `${url}/shop?q={search_term_string}`,
            "query-input": "required name=search_term_string",
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
