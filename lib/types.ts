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

export interface CartItem extends Product {
    quantity: number;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    image: string;
}
