import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/db'

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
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

        // Update product
        const product = await prisma.product.update({
            where: { id },
            data: {
                name,
                slug,
                description,
                price: parseFloat(price),
                currency,
                categoryId,
                images,
                inStock,
                featured,
                specs,
            },
        })

        return NextResponse.json({ product })
    } catch (error: any) {
        console.error('Error updating product:', error)
        return NextResponse.json(
            { error: error.message || 'Failed to update product' },
            { status: 500 }
        )
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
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

        await prisma.product.delete({
            where: { id },
        })

        return NextResponse.json({ success: true })
    } catch (error: any) {
        console.error('Error deleting product:', error)
        return NextResponse.json(
            { error: error.message || 'Failed to delete product' },
            { status: 500 }
        )
    }
}
