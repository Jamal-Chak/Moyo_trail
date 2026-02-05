'use client';

type EventName =
    | 'ADD_TO_CART'
    | 'REMOVE_FROM_CART'
    | 'BEGIN_CHECKOUT'
    | 'PURCHASE'
    | 'VIEW_PRODUCT'
    | 'SEARCH';

interface EventData {
    productId?: string;
    productName?: string;
    price?: number;
    currency?: string;
    quantity?: number;
    category?: string;
    searchTerm?: string;
    orderId?: string;
    value?: number; // Total value of action
}

export const trackEvent = async (name: EventName, data: EventData = {}) => {
    // In production, you would send this to Google Analytics, Mixpanel, or your own DB
    console.log(`[Analytics] ${name}:`, data);

    try {
        await fetch('/api/analytics/track', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, data, timestamp: new Date().toISOString() }),
        });
    } catch (error) {
        console.error('[Analytics] Failed to track event:', error);
    }
};
