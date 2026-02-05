import { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://moyotrail.co.za';

    // Fetch all products
    const products = await prisma.product.findMany({
        select: { slug: true, updatedAt: true },
    });

    // Fetch all blog posts
    const posts = await (prisma as any).post.findMany({
        select: { slug: true, updatedAt: true },
    });

    // Static pages
    const staticPages = [
        '',
        '/shop',
        '/blog',
        '/cart',
        '/wishlist',
        '/shipping',
        '/legal/privacy',
        '/legal/terms',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // Product pages
    const productPages = products.map((product) => ({
        url: `${baseUrl}/shop/${product.slug}`,
        lastModified: product.updatedAt,
        changeFrequency: 'daily' as const,
        priority: 0.7,
    }));

    // Blog pages
    const blogPages = posts.map((post: any) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.updatedAt,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }));

    return [...staticPages, ...productPages, ...blogPages];
}
