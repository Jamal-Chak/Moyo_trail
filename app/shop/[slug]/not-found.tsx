import Link from "next/link";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
            <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                <span className="text-6xl">404</span>
            </div>

            <h1 className="mb-4 font-heading text-4xl font-bold tracking-tight">
                Product Not Found
            </h1>

            <p className="mb-8 text-lg text-muted-foreground">
                Sorry, we couldn't find the product you're looking for. It might have been removed or is temporarily unavailable.
            </p>

            <div className="flex gap-4">
                <Button asChild>
                    <Link href="/shop">
                        Continue Shopping
                    </Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/">
                        <Home className="mr-2 h-4 w-4" />
                        Back to Home
                    </Link>
                </Button>
            </div>
        </div>
    );
}
