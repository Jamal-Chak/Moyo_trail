import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { NewsletterForm } from "../newsletter/newsletter-form";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t bg-muted/50">
            <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="font-heading text-2xl font-bold text-primary">
                            MOYO Trail
                        </div>
                        <p className="text-sm text-muted-foreground">
                            The Heart of African Adventure
                        </p>
                        <div className="flex gap-4">
                            <Link
                                href="https://instagram.com"
                                target="_blank"
                                className="text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                            <Link
                                href="https://facebook.com"
                                target="_blank"
                                className="text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <Facebook className="h-5 w-5" />
                                <span className="sr-only">Facebook</span>
                            </Link>
                            <Link
                                href="https://twitter.com"
                                target="_blank"
                                className="text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="mb-4 font-semibold">Shop</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/shop"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    All Products
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/shop?category=tents"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Tents & Shelters
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/shop?category=sleeping"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Sleeping Gear
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/shop?category=backpacks"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Backpacks
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="mb-4 font-semibold">Support</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/blog"
                                    className="text-muted-foreground transition-colors hover:text-foreground line-clamp-1"
                                >
                                    Adventure Guides
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/faq"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="mb-4 font-semibold">Legal</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/legal/terms"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/legal/privacy"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/legal/shipping-policy"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Shipping Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/legal/refund-policy"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Refund Policy
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 rounded-2xl bg-primary/5 p-8 text-center sm:p-12">
                    <h3 className="text-xl font-bold mb-2">Join the Adventure</h3>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                        Sign up for our newsletter to receive expert gear tips and special offers. Get 10% off your first order!
                    </p>
                    <NewsletterForm />
                </div>

                <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; {currentYear} MOYO Trail. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
