import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/db'

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient()

        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        const body = await request.json()
        const { name, slug, description, price, currency, categoryId, images, inStock, featured, specs } = body

        // Validate required fields
        if (!name || !slug || !description || !price || !categoryId) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Check if slug already exists
        const existing = await prisma.product.findUnique({
            where: { slug },
        })

        if (existing) {
            return NextResponse.json(
                { error: 'Slug already exists' },
                { status: 400 }
            )
        }

        // Create product
        const product = await prisma.product.create({
            data: {
                name,
                slug,
                description,
                price: parseFloat(price),
                currency: currency || 'ZAR',
                categoryId,
                images: images || [],
                inStock: inStock ?? true,
                featured: featured ?? false,
                specs: specs || {},
            },
        })

        // Create inventory record
        await prisma.inventory.create({
            data: {
                productId: product.id,
                quantity: inStock ? 100 : 0,
                threshold: 10,
            },
        })

        return NextResponse.json({ product }, { status: 201 })
    } catch (error: any) {
        console.error('Error creating product:', error)
        return NextResponse.json(
            { error: error.message || 'Failed to create product' },
            { status: 500 }
        )
    }
}

export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient()

        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        const products = await prisma.product.findMany({
            include: {
                category: true,
                inventory: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        })

        return NextResponse.json({ products })
    } catch (error) {
        console.error('Error fetching products:', error)
        return NextResponse.json(
            { error: 'Failed to fetch products' },
            { status: 500 }
        )
    }
}
