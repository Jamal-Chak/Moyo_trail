import { Truck, Package, ArrowLeftRight } from "lucide-react";
import { shippingCountries } from "@/lib/utils/shipping";

export default function ShippingPage() {
    return (
        <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
            <div className="space-y-12">
                <div className="text-center">
                    <h1 className="font-heading text-4xl font-bold tracking-tight">
                        Shipping & Returns
                    </h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Delivering across Africa with care
                    </p>
                </div>

                {/* Shipping Information */}
                <div>
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                            <Truck className="h-6 w-6 text-primary" />
                        </div>
                        <h2 className="font-heading text-2xl font-bold">
                            Shipping Policy
                        </h2>
                    </div>

                    <div className="prose prose-lg">
                        <p>
                            We ship to multiple countries across Africa. Shipping costs are
                            calculated based on your location and the weight of your order.
                        </p>

                        <h3>Countries We Ship To</h3>
                        <ul>
                            {shippingCountries.map((country) => (
                                <li key={country.code}>{country.name}</li>
                            ))}
                        </ul>

                        <h3>Delivery Times</h3>
                        <ul>
                            <li>
                                <strong>South Africa:</strong> 3-5 business days
                            </li>
                            <li>
                                <strong>Zimbabwe, Botswana, Namibia:</strong> 5-7 business days
                            </li>
                            <li>
                                <strong>Kenya, Nigeria:</strong> 7-14 business days
                            </li>
                        </ul>

                        <h3>Tracking</h3>
                        <p>
                            All orders are shipped with tracking numbers. You&apos;ll receive an
                            email with tracking information once your order ships.
                        </p>
                    </div>
                </div>

                {/* Processing */}
                <div>
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                            <Package className="h-6 w-6 text-primary" />
                        </div>
                        <h2 className="font-heading text-2xl font-bold">
                            Order Processing
                        </h2>
                    </div>

                    <div className="prose prose-lg">
                        <p>
                            Orders are processed within 1-2 business days. You&apos;ll receive a
                            confirmation email when your order ships.
                        </p>
                        <p>
                            Please note that during peak seasons (holidays, sales), processing
                            times may be slightly longer.
                        </p>
                    </div>
                </div>

                {/* Returns */}
                <div>
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                            <ArrowLeftRight className="h-6 w-6 text-primary" />
                        </div>
                        <h2 className="font-heading text-2xl font-bold">
                            Returns & Exchanges
                        </h2>
                    </div>

                    <div className="prose prose-lg">
                        <h3>30-Day Return Policy</h3>
                        <p>
                            We offer a 30-day return policy on all unused items in their
                            original packaging. If you&apos;re not completely satisfied with your
                            purchase, you can return it for a full refund or exchange.
                        </p>

                        <h3>How to Return</h3>
                        <ol>
                            <li>Contact our customer service team at support@moyotrail.africa</li>
                            <li>Provide your order number and reason for return</li>
                            <li>Receive return shipping instructions</li>
                            <li>Ship the item back to us</li>
                            <li>Receive your refund within 7-10 business days</li>
                        </ol>

                        <h3>Conditions</h3>
                        <ul>
                            <li>Items must be unused and in original packaging</li>
                            <li>Proof of purchase is required</li>
                            <li>Customer is responsible for return shipping costs</li>
                            <li>
                                Defective or damaged items are covered by our warranty and
                                return shipping is free
                            </li>
                        </ul>

                        <h3>Warranty</h3>
                        <p>
                            All products come with manufacturer warranties. If you receive a
                            defective item, contact us immediately for a replacement or refund.
                        </p>
                    </div>
                </div>

                {/* Contact */}
                <div className="rounded-2xl bg-muted p-8 text-center">
                    <h2 className="mb-2 font-heading text-2xl font-bold">
                        Questions?
                    </h2>
                    <p className="text-muted-foreground">
                        Contact our support team at{" "}
                        <a
                            href="mailto:support@moyotrail.africa"
                            className="font-medium text-primary hover:underline"
                        >
                            support@moyotrail.africa
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
