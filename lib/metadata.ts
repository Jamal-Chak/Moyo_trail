import { Metadata } from "next";

interface MetadataParams {
    title: string;
    description: string;
    path?: string;
    image?: string;
    type?: "website" | "article";
}

export function generateMetadata({
    title,
    description,
    path = "",
    image = "/og-image.png",
    type = "website",
}: MetadataParams): Metadata {
    const siteName = "MOYO Trail";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://moyotrail.africa";
    const fullUrl = `${siteUrl}${path}`;
    const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

    return {
        title: fullTitle,
        description,
        keywords: [
            "outdoor gear",
            "camping equipment",
            "African adventure",
            "tents",
            "backpacks",
            "hiking gear",
            "South Africa",
            "overlanding",
        ],
        authors: [{ name: "MOYO Trail" }],
        openGraph: {
            title: fullTitle,
            description,
            url: fullUrl,
            siteName,
            images: [
                {
                    url: image,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
            locale: "en_ZA",
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [image],
        },
        robots: {
            index: true,
            follow: true,
        },
        alternates: {
            canonical: fullUrl,
        },
    };
}

export function generateProductSchema(product: {
    name: string;
    description: string;
    price: number;
    currency: string;
    image: string;
    inStock: boolean;
}) {
    return {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.image,
        offers: {
            "@type": "Offer",
            price: product.price,
            priceCurrency: product.currency,
            availability: product.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
        },
    };
}

export function generateOrganizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "MOYO Trail",
        description: "Premium African outdoor gear built for African landscapes",
        url: "https://moyotrail.africa",
        logo: "https://moyotrail.africa/logo.png",
        contactPoint: {
            "@type": "ContactPoint",
            telephone: "+27-XX-XXX-XXXX",
            contactType: "customer service",
            areaServed: ["ZA", "ZW", "KE", "NG"],
            availableLanguage: ["en"],
        },
        sameAs: [
            "https://instagram.com/moyotrail",
            "https://facebook.com/moyotrail",
            "https://twitter.com/moyotrail",
        ],
    };
}
