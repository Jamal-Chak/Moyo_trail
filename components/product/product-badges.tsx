import { Shield, Truck, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function ProductBadges() {
    return (
        <div className="flex flex-wrap gap-2 my-4">
            <Badge variant="secondary" className="gap-1.5">
                <Shield className="h-3 w-3" />
                Secure Checkout
            </Badge>
            <Badge variant="secondary" className="gap-1.5">
                <Truck className="h-3 w-3" />
                African Shipping
            </Badge>
            <Badge variant="secondary" className="gap-1.5">
                <MessageCircle className="h-3 w-3" />
                WhatsApp Support
            </Badge>
        </div>
    );
}
