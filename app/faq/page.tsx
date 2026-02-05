import { Metadata } from "next";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Frequently Asked Questions | MOYO Trail",
    description:
        "Find answers to common questions about MOYO Trail outdoor gear, shipping, returns, and more.",
};

export default function FAQPage() {
    // FAQ Schema for SEO
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            {
                '@type': 'Question',
                name: 'What payment methods do you accept?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'We accept multiple payment methods including Paystack (South Africa), Flutterwave (Africa), Credit/Debit Cards (Visa, Mastercard), and international cards via Stripe.'
                }
            },
            {
                '@type': 'Question',
                name: 'Which countries do you ship to?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'We currently ship to South Africa, Zimbabwe, Kenya, Nigeria, Botswana, Namibia, Zambia, and Tanzania.'
                }
            },
            {
                '@type': 'Question',
                name: 'What is your return policy?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'We offer a 30-day return guarantee. Items must be unused, in original condition with tags attached.'
                }
            },
            {
                '@type': 'Question',
                name: 'Are your products tested in African conditions?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes! All our gear is carefully selected and tested in real African environments - from the Kalahari Desert to the peaks of Kilimanjaro.'
                }
            }
        ]
    };

    return (
        <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <div className="mb-12 text-center">
                <h1 className="font-heading text-4xl font-bold tracking-tight">
                    Frequently Asked Questions
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Everything you need to know about shopping with MOYO Trail
                </p>
            </div>

            <div className="space-y-8">
                <section>
                    <h2 className="mb-4 font-heading text-2xl font-bold">
                        Ordering & Payment
                    </h2>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>
                                What payment methods do you accept?
                            </AccordionTrigger>
                            <AccordionContent>
                                <p>
                                    We accept multiple payment methods for your convenience:
                                </p>
                                <ul className="mt-2 list-inside list-disc space-y-1">
                                    <li>Paystack (for South African customers)</li>
                                    <li>Flutterwave (for African customers)</li>
                                    <li>Credit/Debit Cards (Visa, Mastercard)</li>
                                    <li>International cards via Stripe</li>
                                </ul>
                                <p className="mt-2">
                                    All transactions are encrypted and secure.
                                </p>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-2">
                            <AccordionTrigger>Is my payment information secure?</AccordionTrigger>
                            <AccordionContent>
                                Yes! We use industry-standard SSL encryption and never store
                                your complete payment card details. All payments are processed
                                through secure, PCI-compliant payment gateways.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-3">
                            <AccordionTrigger>Can I modify or cancel my order?</AccordionTrigger>
                            <AccordionContent>
                                You can cancel or modify your order before it ships. Contact us
                                immediately at orders@moyotrail.africa with your order number.
                                Once shipped, standard return policies apply.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-4">
                            <AccordionTrigger>Do you offer bulk or wholesale pricing?</AccordionTrigger>
                            <AccordionContent>
                                Yes! For bulk orders (10+ items) or wholesale inquiries, please
                                contact our sales team at wholesale@moyotrail.africa for
                                special pricing.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </section>

                <section>
                    <h2 className="mb-4 font-heading text-2xl font-bold">
                        Shipping & Delivery
                    </h2>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="ship-1">
                            <AccordionTrigger>
                                Which countries do you ship to?
                            </AccordionTrigger>
                            <AccordionContent>
                                <p>We currently ship to:</p>
                                <ul className="mt-2 list-inside list-disc space-y-1">
                                    <li>South Africa (nationwide)</li>
                                    <li>Zimbabwe</li>
                                    <li>Kenya</li>
                                    <li>Nigeria</li>
                                    <li>Botswana, Namibia, Zambia, Tanzania</li>
                                </ul>
                                <p className="mt-2">
                                    Don't see your country?{" "}
                                    <Link
                                        href="/contact"
                                        className="text-primary hover:underline"
                                    >
                                        Contact us
                                    </Link>{" "}
                                    - we're expanding!
                                </p>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="ship-2">
                            <AccordionTrigger>How long does delivery take?</AccordionTrigger>
                            <AccordionContent>
                                <p><strong>South Africa:</strong></p>
                                <ul className="list-inside list-disc">
                                    <li>Standard: 3-5 business days (major cities)</li>
                                    <li>Express: 1-2 business days</li>
                                </ul>
                                <p className="mt-2"><strong>International:</strong></p>
                                <ul className="list-inside list-disc">
                                    <li>Standard: 7-14 business days</li>
                                    <li>Express: 3-5 business days</li>
                                </ul>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="ship-3">
                            <AccordionTrigger>Do you offer free shipping?</AccordionTrigger>
                            <AccordionContent>
                                Yes! We offer FREE standard shipping on all South African orders
                                over R1,000. International shipping costs are calculated at
                                checkout based on destination and weight.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="ship-4">
                            <AccordionTrigger>
                                Can I track my order?
                            </AccordionTrigger>
                            <AccordionContent>
                                Absolutely! Once your order ships, you'll receive a tracking
                                number via email. You can track your package through your
                                account or directly on the courier's website.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </section>

                <section>
                    <h2 className="mb-4 font-heading text-2xl font-bold">
                        Returns & Refunds
                    </h2>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="return-1">
                            <AccordionTrigger>What is your return policy?</AccordionTrigger>
                            <AccordionContent>
                                We offer a 30-day return guarantee. Items must be unused, in
                                original condition with tags attached. See our{" "}
                                <Link
                                    href="/legal/refund-policy"
                                    className="text-primary hover:underline"
                                >
                                    Refund Policy
                                </Link>{" "}
                                for full details.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="return-2">
                            <AccordionTrigger>How do I return an item?</AccordionTrigger>
                            <AccordionContent>
                                <ol className="list-inside list-decimal space-y-1">
                                    <li>Email returns@moyotrail.africa within 30 days</li>
                                    <li>Include your order number and reason for return</li>
                                    <li>Receive Return Authorization (RA) number</li>
                                    <li>Ship item back with RA number</li>
                                    <li>Receive refund within 5-7 days of receipt</li>
                                </ol>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="return-3">
                            <AccordionTrigger>Who pays for return shipping?</AccordionTrigger>
                            <AccordionContent>
                                If the item is defective or we sent the wrong product, we cover
                                return shipping. For change of mind returns, customers are
                                responsible for return shipping costs.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </section>

                <section>
                    <h2 className="mb-4 font-heading text-2xl font-bold">
                        Products & Quality
                    </h2>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="product-1">
                            <AccordionTrigger>
                                Are your products tested in African conditions?
                            </AccordionTrigger>
                            <AccordionContent>
                                Yes! All our gear is carefully selected and tested in real
                                African environments - from the Kalahari Desert to the peaks of
                                Kilimanjaro. We ensure our products can handle Africa's unique
                                climates and terrain.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="product-2">
                            <AccordionTrigger>
                                Do products come with warranties?
                            </AccordionTrigger>
                            <AccordionContent>
                                Many products include manufacturer warranties. Warranty terms
                                vary by brand and product. We assist with warranty claims and
                                work directly with manufacturers on your behalf.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="product-3">
                            <AccordionTrigger>
                                What if a product is out of stock?
                            </AccordionTrigger>
                            <AccordionContent>
                                If an item you want is out of stock, you can sign up for email
                                notifications when it's back in stock. Alternatively, contact us
                                at support@moyotrail.africa and we'll help you find a suitable
                                alternative.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </section>

                <section>
                    <h2 className="mb-4 font-heading text-2xl font-bold">
                        About MOYO Trail
                    </h2>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="about-1">
                            <AccordionTrigger>What does "MOYO" mean?</AccordionTrigger>
                            <AccordionContent>
                                "Moyo" means "heart" in several African languages. MOYO Trail
                                represents our heart for African adventure and our commitment to
                                empowering outdoor enthusiasts across the continent.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="about-2">
                            <AccordionTrigger>Where are you based?</AccordionTrigger>
                            <AccordionContent>
                                We're proudly based in South Africa, serving adventurers across
                                the African continent and beyond. Learn more about our story on
                                our{" "}
                                <Link href="/about" className="text-primary hover:underline">
                                    About page
                                </Link>
                                .
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="about-3">
                            <AccordionTrigger>
                                Do you have a physical store?
                            </AccordionTrigger>
                            <AccordionContent>
                                Currently, we operate exclusively online to keep costs low and
                                serve customers across Africa efficiently. However, we're
                                exploring physical locations in major cities. Stay tuned!
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </section>

                <section className="mt-12 rounded-lg bg-primary/5 p-8 text-center">
                    <h3 className="font-heading text-2xl font-bold">
                        Still have questions?
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                        Our team is here to help you gear up for your next adventure.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-4 inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        Contact Us
                    </Link>
                </section>
            </div>
        </div>
    );
}
