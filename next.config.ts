import type { NextConfig } from "next";

// Bundle analyzer (only in development)
const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "**",
            },
        ],
        // Enable modern image formats for better performance
        formats: ['image/avif', 'image/webp'],
        // Configure device sizes for responsive images
        deviceSizes: [640, 750, 828, 1080, 1200, 1920],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        // Cache optimized images for 60 seconds minimum
        minimumCacheTTL: 60,
        // Reduce quality slightly for better performance on slow connections
        dangerouslyAllowSVG: true,
        contentDispositionType: 'attachment',
        contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    },
    // Performance optimizations
    experimental: {
        // Optimize package imports to reduce bundle size
        optimizePackageImports: ['lucide-react', '@radix-ui/react-accordion', '@radix-ui/react-checkbox'],
    },
};

export default withBundleAnalyzer(nextConfig);
