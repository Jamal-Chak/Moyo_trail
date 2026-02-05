import { Category, Product } from "./types";

export const categories: Category[] = [
    // Parent: Camping Gear
    {
        id: "camping-gear",
        name: "Camping Gear",
        slug: "camping-gear",
        description: "Everything you need for a night under the stars",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
    },
    {
        id: "tents",
        name: "Tents",
        slug: "tents",
        description: "Premium tents designed for African weather",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
        parentId: "camping-gear",
    },
    {
        id: "sleeping",
        name: "Sleeping Bags & Mats",
        slug: "sleeping",
        description: "Comfortable sleeping bags and mats",
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
        parentId: "camping-gear",
    },
    {
        id: "kitchen",
        name: "Camp Kitchen",
        slug: "kitchen",
        description: "Stoves, cookware, and dining essentials",
        image: "https://images.unsplash.com/photo-1520095972714-909e91b038e5?w=800&q=80",
        parentId: "camping-gear",
    },

    // Parent: Hiking & Outdoor
    {
        id: "hiking-outdoor",
        name: "Hiking & Outdoor",
        slug: "hiking-outdoor",
        description: "Gear for hikers and trail explorers",
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
    },
    {
        id: "backpacks",
        name: "Backpacks & Bags",
        slug: "backpacks",
        description: "Durable packs for every adventure",
        image: "https://images.unsplash.com/photo-1622260614153-03223fb72052?w=800&q=80",
        parentId: "hiking-outdoor",
    },
    {
        id: "navigation",
        name: "Navigation & Tools",
        slug: "navigation",
        description: "GPS, compasses, and safety equipment",
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
        parentId: "hiking-outdoor",
    },
    {
        id: "furniture",
        name: "Camp Furniture",
        slug: "furniture",
        description: "Chairs, tables and portable furniture",
        image: "https://images.unsplash.com/photo-1596434440620-6d4ce037ae6c?w=800&q=80",
        parentId: "camping-gear",
    },

    // Parent: 4x4 & Overlanding
    {
        id: "4x4-overlanding",
        name: "4x4 & Overlanding",
        slug: "4x4-overlanding",
        description: "Rugged gear for your off-road machine",
        image: "https://images.unsplash.com/photo-1533550824989-8664ec5763ca?w=800&q=80",
    },
    {
        id: "recovery",
        name: "Recovery Gear",
        slug: "recovery",
        description: "Winches, straps and sand tracks",
        image: "https://images.unsplash.com/photo-1588615419957-96e0da9a9602?w=800&q=80",
        parentId: "4x4-overlanding",
    },

    // Parent: Power & Lighting
    {
        id: "power-lighting",
        name: "Power & Lighting",
        slug: "power-lighting",
        description: "Keep your camp bright and your devices charged",
        image: "https://images.unsplash.com/photo-1508873696983-2dfd5898f7c1?w=800&q=80",
    },
    {
        id: "lighting",
        name: "Lighting",
        slug: "lighting",
        description: "Lanterns, headlamps and torches",
        image: "https://images.unsplash.com/photo-1508873696983-2dfd5898f7c1?w=800&q=80",
        parentId: "power-lighting",
    },
    {
        id: "power-solutions",
        name: "Power Solutions",
        slug: "power-solutions",
        description: "Portable power banks and solar panels",
        image: "https://images.unsplash.com/photo-1508873696983-2dfd5898f7c1?w=800&q=80",
        parentId: "power-lighting",
    },

    // Parent: Apparel
    {
        id: "apparel",
        name: "Outdoor Apparel",
        slug: "apparel",
        description: "Clothing for hiking, camping, and cold weather",
        image: "https://images.unsplash.com/photo-1545593169-a3a9619f3790?w=800&q=80",
    },
    {
        id: "jackets",
        name: "Jackets & Hoodies",
        slug: "jackets",
        description: "Stay warm in the wild",
        image: "https://images.unsplash.com/photo-1545593169-a3a9619f3790?w=800&q=80",
        parentId: "apparel",
    },

    // Deals
    {
        id: "deals",
        name: "Deals & Specials",
        slug: "deals",
        description: "Limited time offers and bundles",
        image: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&q=80",
    },

    // Accessories
    {
        id: "accessories",
        name: "Accessories",
        slug: "accessories",
        description: "Travel mugs, flasks, and gadgets",
        image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?w=800&q=80",
    },
];

export const products: Product[] = [
    {
        id: "1",
        name: "Savanna Explorer 4P Tent",
        slug: "savanna-explorer-4p-tent",
        description:
            "Engineered for the rugged African bush, the Savanna Explorer 4P Tent offers unmatched durability and ventilation. Constructed with UV-resistant ripstop canvas and a heavy-duty PVC floor, it's designed to withstand intense sun and unexpected downpours. The large mesh windows ensure maximum airflow during humid nights, while the easy-pitch frame lets you spend more time enjoying the wild and less time wrestling with poles. Ideal for families and overland enthusiasts who refuse to compromise on quality.",
        price: 4999,
        currency: "ZAR",
        category: "tents",
        images: [
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
            "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
        ],
        inStock: true,
        featured: true,
        shippingInfo: "Ships within 24 hours. Delivery takes 2-4 working days.",
        returnInfo: "30-day returns on unused items in original packaging.",
        specs: {
            Capacity: "4 persons",
            Weight: "8.5 kg",
            Dimensions: "240 x 240 x 185 cm",
            "Packed Size": "60 x 20 cm",
            "Waterproof Rating": "3000mm",
        },
    },
    {
        id: "2",
        name: "Kalahari All-Season Sleeping Bag",
        slug: "kalahari-all-season-sleeping-bag",
        description:
            "From the frosty nights of the Drakensberg to the balmy evenings of the Lowveld, the Kalahari All-Season Sleeping Bag is your ultimate sleep companion. Its unique dual-layer synthetic insulation manages heat effectively between 0°C and 20°C. The breathable outer shell repels moisture, and the contoured hood keeps you cozy when the mercury drops. Lightweight, compressible, and built for the diverse African climate, this is the last sleeping bag you'll ever need.",
        price: 1299,
        currency: "ZAR",
        category: "sleeping",
        images: [
            "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
        ],
        inStock: true,
        featured: true,
        shippingInfo: "Ships within 24 hours. Delivery takes 2-4 working days.",
        returnInfo: "30-day returns on unused items in original packaging.",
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
            "Conquer multi-day treks with the Trailblazer 60L. Designed for ergonomic load carrying, this pack features a fully adjustable harness system that transfers weight to your hips, reducing fatigue on long climbs. The ripstop fabric handles thorns and rocks with ease, while the integrated rain cover keeps your gear dry during sudden thunderstorms. With multiple lash points for trekking poles and a dedicated hydration sleeve, it's the perfect companion for the Fish River Canyon or the Otter Trail.",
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
    {
        id: "9",
        name: "4x4 Recovery Kit",
        slug: "4x4-recovery-kit",
        description:
            "Don't let mud, sand, or deep ruts end your expedition. The MOYO 4x4 Recovery Kit is your insurance policy for off-road adventure. Featuring a high-tenacity 8000kg snatch strap, load-rated shackles, and heavy-duty leather palms, you're equipped to handle stuck vehicles safely and effectively. All components are packed into a rugged, high-visibility carry bag that won't get lost in the dust. Essential gear for overlanders and weekend explorers alike.",
        price: 2499,
        discountPrice: 1999,
        currency: "ZAR",
        category: "4x4-overlanding",
        images: [
            "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=800&q=80",
        ],
        inStock: true,
        featured: true,
        specs: {
            "Strap Rating": "8000 kg",
            "Shackle Rating": "4.75 tons",
            Weight: "4.5 kg",
            "Included Items": "Strap, 2x Shackles, Gloves, Bag",
        },
    },
    {
        id: "10",
        name: "Trekker Waterproof Jacket",
        slug: "trekker-waterproof-jacket",
        description:
            "Lightweight, breathable, and fully waterproof jacket for hiking. Features adjustable hood and cuffs.",
        price: 1899,
        currency: "ZAR",
        category: "apparel",
        images: [
            "https://images.unsplash.com/photo-1545593169-a3a9619f3790?w=800&q=80",
        ],
        inStock: true,
        featured: false,
        specs: {
            Material: "Nylon shell with DWR",
            Waterproof: "5000mm",
            Breathability: "5000g/m²/24h",
            Fit: "Regular",
        },
    },
    {
        id: "11",
        name: "Weekend Camping Bundle",
        slug: "weekend-camping-bundle",
        description:
            "Complete starter set for weekend camping. Includes a 2-person tent, 2 sleeping bags, and a basic lantern.",
        price: 4500,
        discountPrice: 3800,
        currency: "ZAR",
        category: "deals",
        images: [
            "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
        ],
        inStock: true,
        featured: true,
        specs: {
            Includes: "Tent, 2x Sleeping Bags, Lantern",
            Savings: "R700",
            Rated: "3-Season",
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
