import { Category, Product } from "./types";

export const categories: Category[] = [
    {
        id: "1",
        name: "Tents & Shelters",
        slug: "tents",
        description: "Premium tents designed for African weather",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
    },
    {
        id: "2",
        name: "Sleeping Gear",
        slug: "sleeping",
        description: "Comfortable sleeping bags and mats",
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
    },
    {
        id: "3",
        name: "Camp Kitchen",
        slug: "kitchen",
        description: "Stoves, cookware, and dining essentials",
        image: "https://images.unsplash.com/photo-1520095972714-909e91b038e5?w=800&q=80",
    },
    {
        id: "4",
        name: "Backpacks & Bags",
        slug: "backpacks",
        description: "Durable packs for every adventure",
        image: "https://images.unsplash.com/photo-1622260614153-03223fb72052?w=800&q=80",
    },
    {
        id: "5",
        name: "Lighting",
        slug: "lighting",
        description: "Solar and battery-powered lights",
        image: "https://images.unsplash.com/photo-1523438097201-512ae7d59c44?w=800&q=80",
    },
    {
        id: "6",
        name: "Navigation & Safety",
        slug: "navigation",
        description: "GPS, compasses, and safety equipment",
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
    },
];

export const products: Product[] = [
    {
        id: "1",
        name: "Savanna Explorer 4P Tent",
        slug: "savanna-explorer-4p-tent",
        description:
            "Premium 4-person tent designed for African conditions. Features UV-resistant fabric, excellent ventilation, and easy setup. Perfect for family camping and overlanding adventures.",
        price: 4999,
        currency: "ZAR",
        category: "tents",
        images: [
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
            "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
        ],
        inStock: true,
        featured: true,
        specs: {
            Capacity: "4 persons",
            Weight: "5.2 kg",
            "Packed Size": "60 x 20 cm",
            "Waterproof Rating": "3000mm",
        },
    },
    {
        id: "2",
        name: "Kalahari All-Season Sleeping Bag",
        slug: "kalahari-all-season-sleeping-bag",
        description:
            "Versatile sleeping bag rated for 0°C to 20°C. Ideal for the varying temperatures of African nights. Lightweight and compressible.",
        price: 1299,
        currency: "ZAR",
        category: "sleeping",
        images: [
            "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
        ],
        inStock: true,
        featured: true,
        specs: {
            "Temperature Rating": "0°C to 20°C",
            Weight: "1.2 kg",
            "Packed Size": "35 x 18 cm",
            Fill: "Synthetic",
        },
    },
    {
        id: "3",
        name: "Bush Chef Camp Stove",
        slug: "bush-chef-camp-stove",
        description:
            "Reliable 2-burner gas stove with windshield. Perfect for cooking in windy African conditions. Compact and efficient.",
        price: 899,
        currency: "ZAR",
        category: "kitchen",
        images: [
            "https://images.unsplash.com/photo-1520095972714-909e91b038e5?w=800&q=80",
        ],
        inStock: true,
        featured: false,
        specs: {
            Burners: "2",
            "Fuel Type": "LPG",
            Weight: "2.5 kg",
            "Burn Time": "2 hours per 450g canister",
        },
    },
    {
        id: "4",
        name: "Trailblazer 60L Backpack",
        slug: "trailblazer-60l-backpack",
        description:
            "Heavy-duty 60L hiking backpack with adjustable harness system. Multiple compartments for organized packing. Rain cover included.",
        price: 2199,
        currency: "ZAR",
        category: "backpacks",
        images: [
            "https://images.unsplash.com/photo-1622260614153-03223fb72052?w=800&q=80",
        ],
        inStock: true,
        featured: true,
        specs: {
            Capacity: "60 litres",
            Weight: "1.8 kg",
            "Torso Range": "45-55 cm",
            "Load Capacity": "25 kg",
        },
    },
    {
        id: "5",
        name: "Solar Camp Lantern 300",
        slug: "solar-camp-lantern-300",
        description:
            "Portable solar-powered lantern with 300 lumens output. USB rechargeable with power bank function. Multiple brightness modes.",
        price: 549,
        currency: "ZAR",
        category: "lighting",
        images: [
            "https://images.unsplash.com/photo-1523438097201-512ae7d59c44?w=800&q=80",
        ],
        inStock: true,
        featured: false,
        specs: {
            Brightness: "300 lumens",
            "Battery Life": "up to 24 hours",
            "Charge Time": "6 hours solar / 3 hours USB",
            Weight: "280g",
        },
    },
    {
        id: "6",
        name: "Highlands 2P Ultralight Tent",
        slug: "highlands-2p-ultralight-tent",
        description:
            "Ultra-lightweight 2-person backpacking tent. Freestanding design with excellent weather protection. Weighs only 1.9kg with poles.",
        price: 3299,
        currency: "ZAR",
        category: "tents",
        images: [
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
        ],
        inStock: true,
        featured: false,
        specs: {
            Capacity: "2 persons",
            Weight: "1.9 kg",
            "Packed Size": "45 x 15 cm",
            "Waterproof Rating": "4000mm",
        },
    },
    {
        id: "7",
        name: "Sleeping Mat Self-Inflating",
        slug: "sleeping-mat-self-inflating",
        description:
            "Comfortable self-inflating sleeping mat with 5cm thickness. R-value 4.2 for excellent insulation. Pack size optimized for travel.",
        price: 799,
        currency: "ZAR",
        category: "sleeping",
        images: [
            "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
        ],
        inStock: true,
        featured: false,
        specs: {
            Thickness: "5 cm",
            "R-Value": "4.2",
            Weight: "1.1 kg",
            "Packed Size": "30 x 15 cm",
        },
    },
    {
        id: "8",
        name: "Trail Summit 40L Daypack",
        slug: "trail-summit-40l-daypack",
        description:
            "Versatile 40L daypack perfect for day hikes and summit attempts. Hydration compatible with multiple pockets for organization.",
        price: 1499,
        currency: "ZAR",
        category: "backpacks",
        images: [
            "https://images.unsplash.com/photo-1622260614153-03223fb72052?w=800&q=80",
        ],
        inStock: true,
        featured: false,
        specs: {
            Capacity: "40 litres",
            Weight: "950g",
            "Hydration Compatible": "Yes (3L reservoir)",
            Pockets: "7",
        },
    },
];

export function getProductBySlug(slug: string): Product | undefined {
    return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
    return products.filter((p) => p.category === categorySlug);
}

export function getFeaturedProducts(): Product[] {
    return products.filter((p) => p.featured);
}
