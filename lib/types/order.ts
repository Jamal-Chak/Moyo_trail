// Order-related types

export interface OrderItem {
    productId: string;
    quantity: number;
}

export interface CreateOrderRequest {
    items: OrderItem[];
    email: string;
    shippingAddress: {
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
    };
    paymentMethod?: string;
    couponId?: string;
    discountAmount?: number;
}

export interface OrderItemData {
    productId: string;
    quantity: number;
    price: number;
    name: string;
    image: string | null;
}
