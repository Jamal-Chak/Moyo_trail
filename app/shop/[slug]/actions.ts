'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/auth'

export async function submitReview(productId: string, formData: FormData) {
    const session = await getSession()

    if (!session) {
        return { error: 'You must be logged in to leave a review' }
    }

    const rating = parseInt(formData.get('rating') as string)
    const title = formData.get('title') as string
    const comment = formData.get('comment') as string

    if (isNaN(rating) || rating < 1 || rating > 5) {
        return { error: 'Please provide a valid rating between 1 and 5' }
    }

    try {
        // Check if user already reviewed this product
        const existingReview = await prisma.review.findFirst({
            where: {
                productId,
                userId: session.userId,
            }
        })

        if (existingReview) {
            return { error: 'You have already reviewed this product' }
        }

        // Check if user is a verified buyer
        const hasOrdered = await prisma.order.findFirst({
            where: {
                userId: session.userId,
                paymentStatus: 'COMPLETED',
                items: {
                    some: {
                        productId: productId
                    }
                }
            }
        })

        const review = await prisma.review.create({
            data: {
                productId,
                userId: session.userId,
                rating,
                title,
                comment,
                verified: !!hasOrdered,
            }
        })

        // Handle Media Uploads (Mocking the storage step)
        const files = formData.getAll('media') as File[]
        if (files.length > 0) {
            for (const file of files) {
                if (file.size > 0) {
                    // In a production app: upload to S3/Cloudinary and get URL
                    // For now, we simulate with a dummy URL
                    const type = file.type.startsWith('video/') ? 'VIDEO' : 'IMAGE'
                    await (prisma.media as any).create({
                        data: {
                            reviewId: review.id,
                            url: `https://placehold.co/600x400?text=Review+Media`, // Simulated URL
                            type,
                            altText: `Review media from ${session.user.name}`
                        }
                    })
                }
            }
        }

        revalidatePath(`/shop/[slug]`, 'page')
        return { success: true }
    } catch (error: any) {
        console.error('Review submission error:', error)
        return { error: 'Failed to submit review. Please try again later.' }
    }
}
