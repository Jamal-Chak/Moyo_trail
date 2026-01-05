export interface ShippingCountry {
    code: string;
    name: string;
    currency: string;
    baseShippingCost: number;
    perKgCost: number;
}

export const shippingCountries: ShippingCountry[] = [
    {
        code: "ZA",
        name: "South Africa",
        currency: "ZAR",
        baseShippingCost: 120,
        perKgCost: 25,
    },
    {
        code: "ZW",
        name: "Zimbabwe",
        currency: "USD",
        baseShippingCost: 35,
        perKgCost: 8,
    },
    {
        code: "KE",
        name: "Kenya",
        currency: "KES",
        baseShippingCost: 1500,
        perKgCost: 400,
    },
    {
        code: "NG",
        name: "Nigeria",
        currency: "NGN",
        baseShippingCost: 8000,
        perKgCost: 2000,
    },
    {
        code: "BW",
        name: "Botswana",
        currency: "BWP",
        baseShippingCost: 250,
        perKgCost: 60,
    },
    {
        code: "NA",
        name: "Namibia",
        currency: "NAD",
        baseShippingCost: 200,
        perKgCost: 45,
    },
];

export function calculateShipping(
    countryCode: string,
    totalWeight: number = 5
): number {
    const country = shippingCountries.find((c) => c.code === countryCode);
    if (!country) return 0;

    return country.baseShippingCost + country.perKgCost * totalWeight;
}

export function getCountryByCode(code: string): ShippingCountry | undefined {
    return shippingCountries.find((c) => c.code === code);
}
