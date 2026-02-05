'use server'

import { revalidatePath } from 'next/cache'
import prisma from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function toggleWishlist(productId: string) {
    const session = await getSession()

    if (!session) {
        return { error: 'You must be logged in to manage your wishlist' }
    }

    try {
        const existing = await (prisma as any).wishlistItem.findUnique({
            where: {
                userId_productId: {
                    userId: session.userId,
                    productId,
                }
            }
        })

        if (existing) {
            await (prisma as any).wishlistItem.delete({
                where: { id: existing.id }
            })
            revalidatePath('/wishlist')
            revalidatePath('/shop')
            return { success: true, action: 'removed' }
        } else {
            await (prisma as any).wishlistItem.create({
                data: {
                    userId: session.userId,
                    productId,
                }
            })
            revalidatePath('/wishlist')
            revalidatePath('/shop')
            return { success: true, action: 'added' }
        }
    } catch (error) {
        console.error('Wishlist toggle error:', error)
        return { error: 'Failed to update wishlist' }
    }
}

export async function getWishlistItems() {
    const session = await getSession()

    if (!session) return []

    try {
        const items = await (prisma as any).wishlistItem.findMany({
            where: { userId: session.userId },
            include: {
                product: {
                    include: {
                        images: {
                            take: 1,
                            orderBy: { order: 'asc' }
                        },
                        category: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        })
        return items
    } catch (error) {
        console.error('Get wishlist error:', error)
        return []
    }
}

export async function isInWishlist(productId: string) {
    const session = await getSession()
    if (!session) return false

    const item = await (prisma as any).wishlistItem.findUnique({
        where: {
            userId_productId: {
                userId: session.userId,
                productId,
            }
        }
    })
    return !!item
}
