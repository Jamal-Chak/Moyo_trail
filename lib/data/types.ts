export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    image: string;
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    currency: string;
    category: string;
    images: string[];
    inStock: boolean;
    featured: boolean;
    specs?: Record<string, string>;
}
