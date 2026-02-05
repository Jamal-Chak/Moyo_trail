export type ShippingRegion = 'ZA' | 'SADC' | 'AFRICA' | 'INTERNATIONAL';

export interface ShippingRule {
    region: ShippingRegion;
    label: string;
    rate: number;
    freeThreshold?: number;
}

export const SHIPPING_RULES: Record<ShippingRegion, ShippingRule> = {
    ZA: {
        region: 'ZA',
        label: 'South Africa',
        rate: 100,
        freeThreshold: 1000,
    },
    SADC: {
        region: 'SADC',
        label: 'Southern Africa (SADC)',
        rate: 350,
    },
    AFRICA: {
        region: 'AFRICA',
        label: 'Rest of Africa',
        rate: 600,
    },
    INTERNATIONAL: {
        region: 'INTERNATIONAL',
        label: 'International',
        rate: 950,
    },
};

export function calculateShipping(region: ShippingRegion, subtotal: number): number {
    const rule = SHIPPING_RULES[region];
    if (rule.freeThreshold && subtotal >= rule.freeThreshold) {
        return 0;
    }
    return rule.rate;
}

export const COUNTRIES = [
    { code: 'ZA', name: 'South Africa', region: 'ZA' },
    { code: 'BW', name: 'Botswana', region: 'SADC' },
    { code: 'NA', name: 'Namibia', region: 'SADC' },
    { code: 'ZW', name: 'Zimbabwe', region: 'SADC' },
    { code: 'MZ', name: 'Mozambique', region: 'SADC' },
    { code: 'LS', name: 'Lesotho', region: 'SADC' },
    { code: 'SZ', name: 'Eswatini', region: 'SADC' },
    { code: 'NG', name: 'Nigeria', region: 'AFRICA' },
    { code: 'KE', name: 'Kenya', region: 'AFRICA' },
    { code: 'GH', name: 'Ghana', region: 'AFRICA' },
    { code: 'US', name: 'United States', region: 'INTERNATIONAL' },
    { code: 'GB', name: 'United Kingdom', region: 'INTERNATIONAL' },
    { code: 'DE', name: 'Germany', region: 'INTERNATIONAL' },
    { code: 'AU', name: 'Australia', region: 'INTERNATIONAL' },
    // Add more as needed
] as const;

export function getCountryByCode(code: string) {
    return COUNTRIES.find((c) => c.code === code);
}

export function getRegionByCountry(countryCode: string): ShippingRegion {
    const country = getCountryByCode(countryCode);
    return country?.region || 'ZA';
}
