import Link from 'next/link';
import { ShieldX, Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function UnauthorizedPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-950 p-4">
            <div className="max-w-md w-full text-center">
                {/* Icon */}
                <div className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20">
                    <ShieldX className="w-10 h-10 text-red-500" />
                </div>

                {/* Title */}
                <h1 className="text-3xl font-bold text-white mb-4">
                    Access Denied
                </h1>

                {/* Description */}
                <p className="text-neutral-400 mb-8">
                    You don't have permission to access this area. This section is restricted to administrators only.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild variant="outline" className="border-neutral-700">
                        <Link href="/" className="flex items-center gap-2">
                            <Home className="w-4 h-4" />
                            Go Home
                        </Link>
                    </Button>
                    <Button asChild className="bg-orange-600 hover:bg-orange-700">
                        <Link href="/shop" className="flex items-center gap-2">
                            <ArrowLeft className="w-4 h-4" />
                            Continue Shopping
                        </Link>
                    </Button>
                </div>

                {/* Help Text */}
                <p className="mt-8 text-sm text-neutral-500">
                    If you believe this is an error, please contact{' '}
                    <a href="mailto:support@moyotrail.co.za" className="text-orange-500 hover:underline">
                        support@moyotrail.co.za
                    </a>
                </p>
            </div>
        </div>
    );
}
