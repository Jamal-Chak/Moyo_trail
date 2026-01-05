import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Shipping Policy | MOYO Trail",
    description:
        "Shipping and delivery information for MOYO Trail orders across Africa.",
};

export default function ShippingPolicyPage() {
    return (
        <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
            <h1 className="mb-8 font-heading text-4xl font-bold tracking-tight">
                Shipping Policy
            </h1>

            <div className="prose prose-slate max-w-none prose-headings:font-heading">
                <p className="text-muted-foreground">
                    <strong>Last Updated:</strong> December 27, 2025
                </p>

                <section className="mt-8">
                    <h2>1. Shipping Coverage</h2>
                    <p>
                        MOYO Trail ships to the following African countries:
                    </p>
                    <ul>
                        <li><strong>South Africa</strong> – Nationwide delivery</li>
                        <li><strong>Zimbabwe</strong></li>
                        <li><strong>Kenya</strong></li>
                        <li><strong>Nigeria</strong></li>
                        <li><strong>Botswana</strong></li>
                        <li><strong>Namibia</strong></li>
                        <li><strong>Zambia</strong></li>
                        <li><strong>Tanzania</strong></li>
                    </ul>
                    <p>
                        Additional African countries may be added. Please contact us if
                        your country is not listed.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>2. Shipping Methods and Times</h2>

                    <h3>2.1 South Africa</h3>
                    <ul>
                        <li>
                            <strong>Standard Delivery:</strong> 3-5 business days (major
                            cities), 5-7 business days (remote areas)
                        </li>
                        <li>
                            <strong>Express Delivery:</strong> 1-2 business days (major
                            cities only)
                        </li>
                        <li>
                            <strong>Collection Points:</strong> Available at selected
                            Pudo Locker locations
                        </li>
                    </ul>

                    <h3>2.2 Regional Africa</h3>
                    <ul>
                        <li>
                            <strong>Standard International:</strong> 7-14 business days
                        </li>
                        <li>
                            <strong>Express International:</strong> 3-5 business days
                            (select cities)
                        </li>
                    </ul>

                    <p className="mt-4">
                        <em>Note:</em> Delivery times are estimates and not guarantees.
                        Customs clearance, remote locations, and public holidays may
                        cause delays.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>3. Shipping Costs</h2>

                    <h3>3.1 South Africa</h3>
                    <table className="min-w-full border-collapse border">
                        <thead>
                            <tr className="bg-muted">
                                <th className="border p-2 text-left">Order Value</th>
                                <th className="border p-2 text-left">Standard</th>
                                <th className="border p-2 text-left">Express</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="border p-2">Under R500</td>
                                <td className="border p-2">R99</td>
                                <td className="border p-2">R199</td>
                            </tr>
                            <tr>
                                <td className="border p-2">R500 - R1,000</td>
                                <td className="border p-2">R79</td>
                                <td className="border p-2">R179</td>
                            </tr>
                            <tr>
                                <td className="border p-2">Over R1,000</td>
                                <td className="border p-2">FREE</td>
                                <td className="border p-2">R149</td>
                            </tr>
                        </tbody>
                    </table>

                    <h3 className="mt-6">3.2 International Shipping</h3>
                    <p>
                        International shipping costs are calculated based on:
                    </p>
                    <ul>
                        <li>Destination country</li>
                        <li>Parcel weight and dimensions</li>
                        <li>Selected shipping method</li>
                    </ul>
                    <p>
                        Final shipping cost will be calculated at checkout based on
                        your delivery address.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>4. Order Processing</h2>
                    <h3>4.1 Processing Time</h3>
                    <p>
                        Orders are processed within:<br />
                        • <strong>1-2 business days</strong> for in-stock items<br />
                        • <strong>3-5 business days</strong> for pre-orders or special items
                    </p>

                    <h3>4.2 Order Tracking</h3>
                    <p>
                        Once your order ships, you'll receive:
                    </p>
                    <ul>
                        <li>Shipping confirmation email</li>
                        <li>Tracking number</li>
                        <li>Estimated delivery date</li>
                    </ul>
                    <p>
                        Track your order through your account or the courier's tracking
                        portal.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>5. Customs and Import Duties</h2>

                    <h3>5.1 International Orders</h3>
                    <p>
                        For international shipments, customers are responsible for:
                    </p>
                    <ul>
                        <li>Import duties and taxes</li>
                        <li>Customs clearance fees</li>
                        <li>Any additional charges imposed by your country</li>
                    </ul>

                    <h3>5.2 Customs Documentation</h3>
                    <p>
                        We provide all necessary documentation for customs clearance,
                        including commercial invoices and product descriptions.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>6. Delivery Conditions</h2>

                    <h3>6.1 Delivery Address</h3>
                    <p>
                        Please ensure your shipping address is accurate and complete.
                        We cannot deliver to:
                    </p>
                    <ul>
                        <li>P.O. Boxes (except where collection points are available)</li>
                        <li>Military bases</li>
                        <li>Areas inaccessible to couriers</li>
                    </ul>

                    <h3>6.2 Failed Deliveries</h3>
                    <p>
                        If delivery cannot be completed due to:
                    </p>
                    <ul>
                        <li>Incorrect address</li>
                        <li>Recipient unavailable after multiple attempts</li>
                        <li>Refused delivery</li>
                    </ul>
                    <p>
                        The package will be returned to us, and you may be charged for
                        return shipping. Refunds will be issued minus shipping costs.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>7. Damaged or Lost Packages</h2>

                    <h3>7.1 Damaged Items</h3>
                    <p>
                        If your package arrives damaged:
                    </p>
                    <ol>
                        <li>Take photos of the damaged packaging and product</li>
                        <li>Contact us within 48 hours at support@moyotrail.africa</li>
                        <li>Do not discard packaging until claim is resolved</li>
                    </ol>

                    <h3>7.2 Lost Packages</h3>
                    <p>
                        If your tracking shows delivered but you haven't received it:
                    </p>
                    <ul>
                        <li>Check with neighbors and building security</li>
                        <li>Verify delivery address was correct</li>
                        <li>Contact us within 7 days for investigation</li>
                    </ul>
                </section>

                <section className="mt-8">
                    <h2>8. Remote and Rural Areas</h2>
                    <p>
                        Delivery to remote or rural locations may:
                    </p>
                    <ul>
                        <li>Take longer than standard delivery times</li>
                        <li>Require additional shipping fees</li>
                        <li>Need collection from nearest courier depot</li>
                    </ul>
                    <p>
                        We'll contact you if your address requires special handling.
                    </p>
                </section>

                <section className="mt-8">
                    <h2>9. Courier Partners</h2>
                    <p>We work with reliable courier services:</p>
                    <ul>
                        <li><strong>South Africa:</strong> Pudo, CourierGuy, Dawn Wing</li>
                        <li><strong>International:</strong> DHL, Aramex, FedEx</li>
                    </ul>
                </section>

                <section className="mt-8">
                    <h2>10. Contact for Shipping Queries</h2>
                    <p>
                        For any shipping-related questions:
                    </p>
                    <address className="not-italic">
                        <strong>Email:</strong> shipping@moyotrail.africa<br />
                        <strong>Phone:</strong> +27 XX XXX XXXX<br />
                        <strong>Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM SAST
                    </address>
                </section>

                <div className="mt-12 rounded-lg border-l-4 border-primary bg-primary/5 p-4">
                    <p className="text-sm font-semibold">Free Shipping Offer</p>
                    <p className="mt-2 text-sm">
                        Enjoy FREE standard shipping on all South African orders over
                        R1,000. Start shopping and gear up for your next adventure!
                    </p>
                </div>
            </div>
        </div>
    );
}
