"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WhatsAppButton() {
    const phoneNumber = "27XXXXXXXXX"; // Replace with actual WhatsApp number
    const message = encodeURIComponent(
        "Hi MOYO Trail! I have a question about your products."
    );
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    return (
        <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50"
        >
            <Button
                size="lg"
                className="h-14 w-14 rounded-full bg-green-500 p-0 shadow-lg hover:bg-green-600 hover:scale-110 transition-all"
                aria-label="Contact us on WhatsApp"
            >
                <MessageCircle className="h-6 w-6" />
            </Button>
        </Link>
    );
}
