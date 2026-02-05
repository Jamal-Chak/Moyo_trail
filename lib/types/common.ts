// Common shared types used throughout the application

export interface Address {
    firstName?: string;
    lastName?: string;
    phone?: string;
    address?: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    postalCode?: string;
    country: string;
}

export interface CartProduct {
    id: string;
    name: string;
    slug: string;
    price: number;
    currency: string;
    images: string[];
    category: string;
    description: string;
    inStock: boolean;
    featured: boolean;
}

export interface GalleryImage {
    id: string;
    url: string;
    altText: string;
    type: string;
}

export interface BundleProduct {
    id: string;
    name: string;
    slug: string;
    price: number;
    currency: string;
    images: Array<{ url: string; altText?: string | null | undefined }>;
    inStock: boolean;
}
