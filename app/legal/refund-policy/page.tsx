import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Refund & Returns Policy | MOYO Trail",
    description:
        "Learn about MOYO Trail's return and refund policy for outdoor gear purchases.",
};

export default function RefundPolicyPage() {
    return (
        <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
            <h1 className="mb-8 font-heading text-4xl font-bold tracking-tight">
                Refund & Returns Policy
            </h1>

            <div className="prose prose-slate max-w-none prose-headings:font-heading">
                <p className="text-muted-foreground">
                    <strong>Last Updated:</strong> December 27, 2025
                </p>

                <div className="my-8 rounded-lg border-l-4 border-primary bg-primary/5 p-4">
                    <p className="font-semibold">30-Day Return Guarantee</p>
                    <p className="mt-2">
                        We want you to be completely satisfied with your purchase. If
                        you're not happy, return it within 30 days for a full refund
                        or exchange.
                    </p>
                </div>

                <section className="mt-8">
                    <h2>1. Return Eligibility</h2>

                    <h3>1.1 Conditions for Returns</h3>
                    <p>To be eligible for a return, items must meet these criteria:</p>
                    <ul>
                        <li>Returned within <strong>30 days</strong> of delivery</li>
                        <li>In original, unused condition</li>
                        <li>With all original tags, packaging, and labels attached</li>
                        <li>Include original receipt or proof of purchase</li>
                        <li>Not damaged or showing signs of use/wear</li>
                    </ul>

                    <h3>1.2 Non-Returnable Items</h3>
                    <p>The following items cannot be returned:</p>
                    <ul>
                        <li>Items marked as "Final Sale" or "Clearance"</li>
                        <li>Customized or personalized products</li>
                        <li>Items damaged due to misuse or negligence</li>
                        <li>Hygiene-sensitive items (e.g., sleeping bags, if opened)</li>
                        <li>Gift cards and vouchers</li>
                    </ul>
                </section>

                <section className="mt-8">
                    <h2>2. Return Process</h2>

                    <h3>Step 1: Initiate Return</h3>
                    <p>Contact us within 30 days of delivery:</p>
                    <ul>
                        <li>Email: returns@moyotrail.africa</li>
                        <li>Include your order number</li>
                        <li>Specify reason for return</li>
                        <li>Indicate if you want refund or exchange</li>
                    </ul>

                    <h3>Step 2: Receive Return Authorization</h3>
                    <p>
                        We'll send you a Return Authorization (RA) number and
                        instructions within 24-48 hours.
                    </p>

                    <h3>Step 3: Package Your Return</h3>
                    <ul>
                        <li>Include RA number on package</li>
                        <li>Pack items securely in original packaging</li>
                        <li>Include copy of invoice/receipt</li>
                        <li>Use tracked shipping service</li>
                    </ul>

                    <h3>Step 4: Ship Your Return</h3>
                    <p>
                        Ship to the address provided in your RA email. Keep tracking
                        number for your records.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>3. Return Shipping Costs</h2>

                    <h3>3.1 Defective or Incorrect Items</h3>
                    <p>
                        If we sent you the wrong item or a defective product, we'll
                        cover return shipping costs. We'll email you a prepaid return
                        label.
                    </p>

                    <h3>3.2 Change of Mind</h3>
                    <p>
                        For returns due to change of mind, customer error, or
                        preference:
                    </p>
                    <ul>
                        <li>
                            <strong>South Africa:</strong> Customer pays return shipping
                            (typically R65-R120)
                        </li>
                        <li>
                            <strong>International:</strong> Customer pays return shipping
                            at applicable international rates
                        </li>
                    </ul>
                </section>

                <section className="mt-8">
                    <h2>4. Refund Process</h2>

                    <h3>4.1 Processing Time</h3>
                    <p>Once we receive your returned item:</p>
                    <ol>
                        <li><strong>Inspection:</strong> 2-3 business days to inspect item</li>
                        <li>
                            <strong>Approval:</strong> Email confirmation of approved refund
                        </li>
                        <li>
                            <strong>Processing:</strong> Refund issued within 5-7 business
                            days
                        </li>
                    </ol>

                    <h3>4.2 Refund Method</h3>
                    <p>Refunds are issued to your original payment method:</p>
                    <ul>
                        <li>Credit/debit card: 5-10 business days</li>
                        <li>Paystack/Flutterwave: 3-5 business days</li>
                        <li>Bank transfer: 2-3 business days</li>
                    </ul>

                    <h3>4.3 Partial Refunds</h3>
                    <p>Partial refunds may be granted for:</p>
                    <ul>
                        <li>Items not in original condition</li>
                        <li>Items with missing parts not due to our error</li>
                        <li>Items returned more than 30 days after delivery</li>
                    </ul>
                </section>

                <section className="mt-8">
                    <h2>5. Exchanges</h2>

                    <h3>5.1 Exchange Process</h3>
                    <p>
                        To exchange an item for a different size, color, or model:
                    </p>
                    <ol>
                        <li>Follow the standard return process</li>
                        <li>Specify the item you want to exchange for</li>
                        <li>We'll verify availability</li>
                        <li>Ship exchange item once original is received</li>
                    </ol>

                    <h3>5.2 Price Differences</h3>
                    <ul>
                        <li>
                            If new item costs <strong>more:</strong> Pay the difference
                            before shipping
                        </li>
                        <li>
                            If new item costs <strong>less:</strong> Receive refund for
                            the difference
                        </li>
                    </ul>
                </section>

                <section className="mt-8">
                    <h2>6. Damaged or Defective Items</h2>

                    <h3>6.1 Reporting Damage</h3>
                    <p>If you receive a damaged or defective item:</p>
                    <ul>
                        <li>
                            Contact us within <strong>48 hours</strong> of delivery
                        </li>
                        <li>Email photos of damage to support@moyotrail.africa</li>
                        <li>Include order number and item description</li>
                    </ul>

                    <h3>6.2 Resolution Options</h3>
                    <p>We'll offer one of the following:</p>
                    <ul>
                        <li>Full refund (including shipping costs)</li>
                        <li>Free replacement</li>
                        <li>Partial refund to keep the item (if minor damage)</li>
                    </ul>
                </section>

                <section className="mt-8">
                    <h2>7. Manufacturer Warranties</h2>
                    <p>
                        Many products come with manufacturer warranties. If a product
                        develops a defect after 30 days:
                    </p>
                    <ul>
                        <li>Contact us for warranty claim assistance</li>
                        <li>We'll facilitate warranty claims with manufacturers</li>
                        <li>Warranty terms vary by brand and product</li>
                    </ul>
                    <p>
                        Warranty claims are subject to manufacturer terms and
                        conditions.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>8. International Returns</h2>

                    <h3>8.1 Return Shipping</h3>
                    <p>
                        International customers are responsible for return shipping
                        costs unless the item is defective or incorrect.
                    </p>

                    <h3>8.2 Customs and Duties</h3>
                    <p>
                        We cannot refund customs duties or import taxes paid on
                        original shipment. You may be subject to additional fees when
                        returning items internationally.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>9. Cancelled Orders</h2>

                    <h3>9.1 Before Shipping</h3>
                    <p>
                        Orders can be cancelled before shipping at no charge. Contact
                        us immediately at orders@moyotrail.africa.
                    </p>

                    <h3>9.2 After Shipping</h3>
                    <p>
                        Once shipped, orders follow the standard return policy. You can
                        refuse delivery and the item will be returned to us.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>10. Contact Returns Department</h2>
                    <p>Questions about returns or refunds?</p>
                    <address className="not-italic">
                        <strong>Email:</strong> returns@moyotrail.africa<br />
                        <strong>Phone:</strong> +27 XX XXX XXXX<br />
                        <strong>Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM SAST
                    </address>
                </section>

                <div className="mt-12 rounded-lg bg-muted p-6">
                    <h3 className="text-lg font-semibold">Your Satisfaction Matters</h3>
                    <p className="mt-2">
                        At MOYO Trail, we're committed to your satisfaction. If you
                        have any concerns about your purchase, please don't hesitate to{" "}
                        <Link
                            href="/contact"
                            className="font-medium text-primary hover:underline"
                        >
                            contact us
                        </Link>
                        . We're here to help make it right.
                    </p>
                </div>
            </div>
        </div>
    );
}
