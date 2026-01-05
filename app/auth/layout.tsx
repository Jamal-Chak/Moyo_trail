import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Authentication',
    description: 'Sign in to your MOYO Trail account',
}

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-neutral-900">
            <div className="container max-w-md mx-auto px-4 py-16">
                {children}
            </div>
        </div>
    )
}
