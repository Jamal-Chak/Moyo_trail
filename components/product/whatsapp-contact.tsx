"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WhatsAppContactProps {
    productName: string;
    productUrl?: string;
    variant?: "default" | "outline" | "link";
    size?: "default" | "sm" | "lg";
    className?: string;
}

export function WhatsAppContact({
    productName,
    productUrl,
    variant = "outline",
    size = "default",
    className = ""
}: WhatsAppContactProps) {
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+27123456789";

    const handleWhatsAppClick = () => {
        // Prepare the message
        const currentUrl = productUrl || (typeof window !== 'undefined' ? window.location.href : '');
        const message = `Hi! I'm interested in the ${productName}.${currentUrl ? ` Link: ${currentUrl}` : ''}`;
        const encodedMessage = encodeURIComponent(message);

        // Remove + and spaces from phone number for the URL
        const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');

        // Detect if mobile for appropriate WhatsApp link
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        const whatsappUrl = isMobile
            ? `https://wa.me/${cleanPhone}?text=${encodedMessage}`
            : `https://web.whatsapp.com/send?phone=${cleanPhone}&text=${encodedMessage}`;

        // Open in new window
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <Button
            onClick={handleWhatsAppClick}
            variant={variant}
            size={size}
            className={className}
        >
            <MessageCircle className="mr-2 h-4 w-4" />
            Ask About This Product
        </Button>
    );
}

// Compact version for trust signals
interface WhatsAppQuickContactProps {
    productName: string;
}

export function WhatsAppQuickContact({ productName }: WhatsAppQuickContactProps) {
    return (
        <WhatsAppContact
            productName={productName}
            variant="link"
            size="sm"
            className="h-auto p-0 text-primary hover:underline"
        />
    );
}
