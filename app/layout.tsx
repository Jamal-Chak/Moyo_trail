import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { CartSynchronizer } from "@/components/cart/cart-synchronizer";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk",
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "MOYO Trail - The Heart of African Adventure",
        template: "%s | MOYO Trail"
    },
    description:
        "Premium African outdoor gear built for African landscapes. Shop tents, camping equipment, backpacks, and adventure gear designed for the African outdoors.",
    keywords: [
        "outdoor gear South Africa",
        "camping equipment South Africa",
        "African adventure gear",
        "safari equipemnt",
        "heavy duty tents",
        "Moyo Trail",
    ],
    authors: [{ name: "MOYO Trail" }],
    creator: "MOYO Trail",
    publisher: "MOYO Trail",
    openGraph: {
        type: "website",
        locale: "en_ZA",
        url: "https://moyotrail.co.za",
        siteName: "MOYO Trail",
        title: "MOYO Trail - Premium African Outdoor Gear",
        description: "Built for the wild. Designed for the landscape. Experience Africa with MOYO Trail.",
        images: [
            {
                url: "/og-image.jpg", // We should ensure this exists or use a high-res placeholder
                width: 1200,
                height: 630,
                alt: "MOYO Trail Adventure Gear",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "MOYO Trail - Premium African Outdoor Gear",
        description: "Built for the wild. Experience Africa with MOYO Trail.",
        images: ["/og-image.jpg"],
    },
    icons: {
        icon: "/favicon.ico",
        shortcut: "/favicon-16x16.png",
        apple: "/apple-touch-icon.png",
    },
};

import { Toaster } from 'sonner'
import { WebsiteJsonLd, OrganizationJsonLd } from '@/components/seo/json-ld'

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://moyotrail.co.za';

    return (
        <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
            <body className="min-h-screen flex flex-col antialiased">
                <WebsiteJsonLd url={siteUrl} />
                <OrganizationJsonLd url={siteUrl} />
                <Header />
                <main className="flex-1">{children}</main>
                <Footer />
                <WhatsAppButton />
                <CartSynchronizer />
                <Toaster position="top-right" richColors />
            </body>
        </html>
    );
}
