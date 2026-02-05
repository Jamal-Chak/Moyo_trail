import { Shield, MapPin, MessageCircle, Undo2 } from "lucide-react";

export function ProductTrust() {
    return (
        <div className="my-8 rounded-xl border bg-muted/30 p-6">
            <h3 className="mb-4 font-heading text-lg font-bold">
                Why Buy From MOYO Trail
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h4 className="font-semibold">Tested for Africa</h4>
                        <p className="text-sm text-muted-foreground">
                            Every product tested in real African conditions
                        </p>
                    </div>
                </div>

                <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h4 className="font-semibold">Pan-African Shipping</h4>
                        <p className="text-sm text-muted-foreground">
                            Delivery across 8+ African countries
                        </p>
                    </div>
                </div>

                <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <MessageCircle className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h4 className="font-semibold">Local Support</h4>
                        <p className="text-sm text-muted-foreground">
                            WhatsApp support in your timezone
                        </p>
                    </div>
                </div>

                <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Undo2 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h4 className="font-semibold">Easy Returns</h4>
                        <p className="text-sm text-muted-foreground">
                            30-day return policy on all products
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
