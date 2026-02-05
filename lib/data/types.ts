export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    image: string;
    parentId?: string;
    children?: Category[];
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    discountPrice?: number;
    currency: string;
    category: string;
    images: string[];
    inStock: boolean;
    featured: boolean;
    shippingInfo?: string;
    returnInfo?: string;
    specs?: Record<string, string>;
}
