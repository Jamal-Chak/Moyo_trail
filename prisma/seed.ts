import { PrismaClient } from '@prisma/client';
import { categories, products } from '../lib/data/products';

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
    await prisma.category.deleteMany();
    await prisma.address.deleteMany();
    await prisma.user.deleteMany();

    // Seed categories
    console.log('📁 Seeding categories...');
    const categoryMap = new Map();

    for (const cat of categories) {
        const category = await prisma.category.create({
            data: {
                name: cat.name,
                slug: cat.slug,
                description: cat.description,
                image: cat.image,
            },
        });
        categoryMap.set(cat.slug, category.id);
        console.log(`  ✓ Created category: ${cat.name}`);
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
                images: prod.images,
                inStock: prod.inStock,
                featured: prod.featured,
                specs: prod.specs || {},
                categoryId: categoryId,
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

    console.log('✅ Seeding completed successfully!');
    console.log(`📊 Summary:`);
    console.log(`   - ${categories.length} categories`);
    console.log(`   - ${products.length} products`);
    console.log(`   - ${products.length} inventory records`);
}

main()
    .catch((e) => {
        console.error('❌ Seeding failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
