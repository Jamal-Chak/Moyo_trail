import { PrismaClient } from '@prisma/client';
import { categories, products } from '../lib/data/products';
import { blogPosts } from '../lib/data/blog';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Clear existing data
    console.log('📦 Clearing existing data...');
    await prisma.orderItem.deleteMany();
    await prisma.payment.deleteMany();
    await prisma.order.deleteMany();
    await prisma.review.deleteMany();
    await prisma.inventory.deleteMany();
    await prisma.product.deleteMany();
    await (prisma as any).category.updateMany({ data: { parentId: null } });
    await prisma.category.deleteMany();
    await prisma.address.deleteMany();
    await prisma.user.deleteMany();
    await (prisma as any).post.deleteMany();
    await (prisma as any).wishlistItem.deleteMany();

    // Seed categories (ordered to handle parentId)
    console.log('📁 Seeding categories...');
    const categoryMap = new Map();

    // First seed parent categories (those without parentId)
    for (const cat of categories.filter(c => !c.parentId)) {
        const category = await (prisma as any).category.create({
            data: {
                name: cat.name,
                slug: cat.slug,
                description: cat.description,
                image: cat.image,
            },
        });
        categoryMap.set(cat.id, category.id);
        console.log(`  ✓ Created parent category: ${cat.name}`);
    }

    // Then seed sub-categories
    for (const cat of categories.filter(c => c.parentId)) {
        const parentId = categoryMap.get(cat.parentId);
        if (!parentId) {
            console.warn(`  ⚠ Parent category not found for sub-category: ${cat.name}`);
            continue;
        }
        const category = await (prisma as any).category.create({
            data: {
                name: cat.name,
                slug: cat.slug,
                description: cat.description,
                image: cat.image,
                parentId: parentId,
            },
        });
        categoryMap.set(cat.id, category.id);
        console.log(`  ✓ Created sub-category: ${cat.name} (Parent: ${cat.parentId})`);
    }

    // Seed products
    console.log('🛍️  Seeding products...');
    for (const prod of products) {
        const categoryId = categoryMap.get(prod.category);
        if (!categoryId) {
            console.warn(`  ⚠ Category not found for product: ${prod.name}`);
            continue;
        }

        const product = await prisma.product.create({
            data: {
                name: prod.name,
                slug: prod.slug,
                description: prod.description,
                price: prod.price,
                currency: prod.currency,
                inStock: prod.inStock,
                featured: prod.featured,
                shippingInfo: prod.shippingInfo,
                returnInfo: prod.returnInfo,
                specs: prod.specs || {},
                categoryId: categoryId,
                images: {
                    create: prod.images.map((url, index) => ({
                        url,
                        order: index,
                        altText: prod.name
                    }))
                }
            },
        });

        // Create inventory record for each product
        await prisma.inventory.create({
            data: {
                productId: product.id,
                quantity: 100, // Default stock quantity
                threshold: 10, // Low stock warning threshold
            },
        });

        console.log(`  ✓ Created product: ${prod.name}`);
    }

    // Seed Blog Posts
    console.log('📝 Seeding blog posts...');
    for (const post of blogPosts) {
        await (prisma as any).post.create({
            data: {
                title: post.title,
                slug: post.slug,
                excerpt: post.excerpt,
                content: post.content,
                image: post.image,
                author: post.author,
                published: true,
            },
        });
        console.log(`  ✓ Created post: ${post.title}`);
    }

    console.log('✅ Seeding completed successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Seeding failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
