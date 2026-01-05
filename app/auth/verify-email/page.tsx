import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Mail } from 'lucide-react'

export default function VerifyEmailPage() {
    return (
        <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl p-8">
            <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Mail className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-3xl font-bold mb-2">Verify Your Email</h1>
                <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                    We&apos;ve sent you a verification email. Please check your inbox and click the link to verify your account.
                </p>
                <p className="text-sm text-neutral-500 mb-8">
                    Didn&apos;t receive the email? Check your spam folder or contact support.
                </p>
                <Link href="/">
                    <Button variant="outline" className="w-full">
                        Back to Home
                    </Button>
                </Link>
            </div>
        </div>
    )
}
