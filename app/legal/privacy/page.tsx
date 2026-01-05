export default function PrivacyPage() {
    return (
        <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
            <div className="prose prose-lg mx-auto">
                <h1 className="font-heading text-4xl font-bold">Privacy Policy</h1>
                <p className="text-muted-foreground">
                    Last updated: December 25, 2025
                </p>

                <div className="mt-8 space-y-6">
                    <section>
                        <h2>1. Introduction</h2>
                        <p>
                            MOYO Trail (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your
                            privacy. This Privacy Policy explains how we collect, use,
                            disclose, and safeguard your information when you visit our
                            website and use our services.
                        </p>
                        <p>
                            This policy complies with the Protection of Personal Information
                            Act (POPIA) of South Africa.
                        </p>
                    </section>

                    <section>
                        <h2>2. Information We Collect</h2>
                        <h3>Personal Information</h3>
                        <p>We may collect the following personal information:</p>
                        <ul>
                            <li>Name and contact information (email, phone, address)</li>
                            <li>Payment information (processed securely by payment providers)</li>
                            <li>Order history and preferences</li>
                            <li>Communication history with customer service</li>
                        </ul>

                        <h3>Automatic Information</h3>
                        <p>We automatically collect certain information, including:</p>
                        <ul>
                            <li>IP address and browser type</li>
                            <li>Device information</li>
                            <li>Pages visited and time spent on our website</li>
                            <li>Referral sources</li>
                        </ul>
                    </section>

                    <section>
                        <h2>3. How We Use Your Information</h2>
                        <p>We use your information to:</p>
                        <ul>
                            <li>Process and fulfill your orders</li>
                            <li>Communicate with you about your orders and inquiries</li>
                            <li>Improve our website and services</li>
                            <li>Send marketing communications (with your consent)</li>
                            <li>Prevent fraud and enhance security</li>
                            <li>Comply with legal obligations</li>
                        </ul>
                    </section>

                    <section>
                        <h2>4. Information Sharing</h2>
                        <p>We may share your information with:</p>
                        <ul>
                            <li>
                                <strong>Service Providers:</strong> Payment processors, shipping
                                companies, and other service providers necessary to fulfill
                                orders
                            </li>
                            <li>
                                <strong>Legal Requirements:</strong> When required by law or to
                                protect our rights
                            </li>
                            <li>
                                <strong>Business Transfers:</strong> In connection with a
                                merger, acquisition, or sale of assets
                            </li>
                        </ul>
                        <p>We do not sell your personal information to third parties.</p>
                    </section>

                    <section>
                        <h2>5. Data Security</h2>
                        <p>
                            We implement appropriate technical and organizational measures to
                            protect your personal information. However, no method of
                            transmission over the internet is 100% secure.
                        </p>
                    </section>

                    <section>
                        <h2>6. Your Rights (POPIA)</h2>
                        <p>Under POPIA, you have the right to:</p>
                        <ul>
                            <li>Access your personal information</li>
                            <li>Request correction of inaccurate information</li>
                            <li>Request deletion of your information</li>
                            <li>Object to processing of your information</li>
                            <li>Withdraw consent for marketing communications</li>
                        </ul>
                        <p>
                            To exercise these rights, contact us at privacy@moyotrail.africa
                        </p>
                    </section>

                    <section>
                        <h2>7. Cookies</h2>
                        <p>
                            We use cookies and similar technologies to enhance your browsing
                            experience, analyze site traffic, and personalize content. You can
                            control cookie preferences through your browser settings.
                        </p>
                    </section>

                    <section>
                        <h2>8. Third-Party Links</h2>
                        <p>
                            Our website may contain links to third-party websites. We are not
                            responsible for the privacy practices of these websites.
                        </p>
                    </section>

                    <section>
                        <h2>9. Children&apos;s Privacy</h2>
                        <p>
                            Our services are not directed to individuals under the age of 18.
                            We do not knowingly collect personal information from children.
                        </p>
                    </section>

                    <section>
                        <h2>10. Changes to This Policy</h2>
                        <p>
                            We may update this Privacy Policy from time to time. We will
                            notify you of significant changes by posting the new policy on
                            this page.
                        </p>
                    </section>

                    <section>
                        <h2>11. Contact Us</h2>
                        <p>
                            If you have questions about this Privacy Policy, please contact
                            us:
                        </p>
                        <ul>
                            <li>Email: privacy@moyotrail.africa</li>
                            <li>Phone: +27 11 234 5678</li>
                            <li>Address: 123 Adventure Street, Johannesburg, 2000, South Africa</li>
                        </ul>
                    </section>

                    <div className="rounded-lg bg-muted p-6">
                        <p className="text-sm font-semibold">Important Notice</p>
                        <p className="mt-2 text-sm text-muted-foreground">
                            This is a template for demonstration purposes. Before launching,
                            this privacy policy should be reviewed and approved by a qualified
                            legal professional familiar with POPIA and South African data
                            protection regulations.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
