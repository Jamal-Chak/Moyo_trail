import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://moyotrail.co.za';

    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: [
                '/api/',
                '/admin/',
                '/cart',
                '/checkout/',
                '/order-confirmation/',
                '/account/',
                '/auth/',
                '/unauthorized',
            ],
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}
