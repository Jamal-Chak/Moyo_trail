'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { createSession, deleteSession } from '@/lib/auth'
import { hashPassword, comparePassword } from '@/lib/password'

export async function login(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if (!email || !password) {
        return { error: 'Email and password are required' }
    }

    try {
        const user = await prisma.user.findUnique({
            where: { email },
        })

        if (!user || !user.password) {
            return { error: 'Invalid credentials' }
        }

        const isValid = await comparePassword(password, user.password)

        if (!isValid) {
            return { error: 'Invalid credentials' }
        }

        await createSession(user.id)
        redirect('/account')
    } catch (error: any) {
        if (error.message === 'NEXT_REDIRECT') throw error
        console.error('Login error:', error)
        return { error: 'Something went wrong' }
    }
}

export async function signup(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const name = formData.get('name') as string

    if (!email || !password || !name) {
        return { error: 'All fields are required' }
    }

    try {
        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return { error: 'User already exists' }
        }

        const hashedPassword = await hashPassword(password)

        const user = await prisma.user.create({
            data: {
                email,
                name,
                password: hashedPassword,
            },
        })

        await createSession(user.id)
        redirect('/account')
    } catch (error: any) {
        if (error.message === 'NEXT_REDIRECT') throw error
        console.error('Signup error:', error)
        return { error: 'Something went wrong' }
    }
}

export async function logout() {
    await deleteSession()
    redirect('/')
}

export async function resetPassword(formData: FormData) {
    // TODO: Implement email sending logic here (e.g. Resend)
    // For now, we'll just mock it or leave it as a TODO since we don't have an email provider setup
    return { success: true, message: "If an account exists, a reset link has been sent.", error: undefined }
}

export async function updatePassword(formData: FormData) {
    // This would require a valid session or reset token logic
    return { error: "Password update not yet implemented in manual auth mode" }
}
