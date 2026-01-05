import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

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
    title: "MOYO Trail - The Heart of African Adventure",
    description:
        "Premium African outdoor gear built for African landscapes. Shop tents, camping equipment, backpacks, and adventure gear designed for the African outdoors.",
    keywords: [
        "outdoor gear",
        "camping equipment",
        "African adventure",
        "tents",
        "backpacks",
        "hiking gear",
        "South Africa",
    ],
    authors: [{ name: "MOYO Trail" }],
    openGraph: {
        title: "MOYO Trail - The Heart of African Adventure",
        description:
            "Premium African outdoor gear built for African landscapes.",
        type: "website",
        locale: "en_ZA",
        siteName: "MOYO Trail",
    },
    twitter: {
        card: "summary_large_image",
        title: "MOYO Trail - The Heart of African Adventure",
        description:
            "Premium African outdoor gear built for African landscapes.",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
            <body className="min-h-screen flex flex-col antialiased">
                <Header />
                <main className="flex-1">{children}</main>
                <Footer />
                <WhatsAppButton />
            </body>
        </html>
    );
}
