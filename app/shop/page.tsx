import { Metadata } from "next";
import ShopClientPage from "./ShopClient";
import { categories } from "@/lib/data/products";

interface Props {
    searchParams: Promise<{ category?: string; q?: string }>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
    const { category, q } = await searchParams;

    if (q) {
        return {
            title: `Search results for "${q}" | Moyo Trail`,
            description: `Browse all products matching "${q}" at Moyo Trail.`,
        };
    }

    if (category) {
        const cat = categories.find((c) => c.slug === category);
        if (cat) {
            return {
                title: `${cat.name} | Moyo Trail`,
                description: cat.description || `Shop ${cat.name} gear at Moyo Trail. Built for African landscapes.`,
                openGraph: {
                    title: `${cat.name} | Moyo Trail`,
                    description: cat.description,
                    images: [cat.image],
                }
            };
        }
    }

    return {
        title: "Shop All Gear | Moyo Trail",
        description: "Explore our full range of premium African outdoor gear. Tents, backpacks, camping furniture and more.",
    };
}

export default function ShopPage() {
    return <ShopClientPage />;
}
