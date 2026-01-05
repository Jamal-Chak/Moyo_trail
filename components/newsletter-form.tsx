"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

export function NewsletterForm() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        // TODO: Implement actual newsletter signup API
        // For now, simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (email && email.includes("@")) {
            setStatus("success");
            setEmail("");
            setTimeout(() => setStatus("idle"), 3000);
        } else {
            setStatus("error");
        }
    };

    return (
        <div className="rounded-lg bg-muted/50 p-6">
            <div className="mb-4">
                <h3 className="font-heading text-xl font-bold">
                    Adventure Awaits in Your Inbox
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                    Get gear guides, exclusive deals, and African adventure stories
                    delivered to you.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
                <div className="flex-1">
                    <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={status === "loading"}
                        required
                        className="w-full"
                    />
                </div>
                <Button
                    type="submit"
                    disabled={status === "loading"}
                    className="flex-shrink-0"
                >
                    {status === "loading" ? (
                        "Subscribing..."
                    ) : (
                        <>
                            <Mail className="mr-2 h-4 w-4" />
                            Subscribe
                        </>
                    )}
                </Button>
            </form>

            {status === "success" && (
                <p className="mt-2 text-sm text-green-600">
                    Thanks for subscribing! Check your inbox.
                </p>
            )}

            {status === "error" && (
                <p className="mt-2 text-sm text-destructive">
                    Please enter a valid email address.
                </p>
            )}
        </div>
    );
}
