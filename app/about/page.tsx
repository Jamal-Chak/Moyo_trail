import Image from "next/image";
import { Heart, Target, Compass } from "lucide-react";
import { generateMetadata as genMeta, generateOrganizationSchema } from "@/lib/metadata";

export const metadata = genMeta({
    title: "About Us",
    description: "Learn about MOYO Trail, founded by Chirandu Moyo. Premium outdoor gear built for African landscapes and tested in real African conditions.",
    path: "/about",
});

export default function AboutPage() {
    const organizationSchema = generateOrganizationSchema();

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
            />
            <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
                <div className="space-y-12">
                    {/* Hero */}
                    <div className="text-center">
                        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
                            About MOYO Trail
                        </h1>
                        <p className="mt-4 text-xl text-muted-foreground">
                            The Heart of African Adventure
                        </p>
                    </div>

                    {/* Story Image */}
                    <div className="relative aspect-[2/1] overflow-hidden rounded-2xl">
                        <Image
                            src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&q=80"
                            alt="African wilderness camping"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 896px"
                        />
                    </div>

                    {/* Our Story */}
                    <div className="prose prose-lg mx-auto">
                        <h2 className="font-heading text-3xl font-bold">Our Story</h2>
                        <p>
                            <strong>MOYO</strong> means &quot;heart&quot; in several African languages.
                            It represents the passion, courage, and spirit that drives every
                            adventurer who explores the magnificent landscapes of our continent.
                        </p>
                        <p>
                            Founded by Chirandu Moyo, a lifelong outdoor enthusiast from
                            Zimbabwe, MOYO Trail was born from a simple observation: African
                            adventurers deserve gear that&apos;s designed and tested for African
                            conditions.
                        </p>
                        <p>
                            From the scorching Kalahari Desert to the lush forests of the
                            Congo, from the peaks of Kilimanjaro to the beaches of Mozambique
                            - Africa&apos;s diversity demands equipment that can handle it all.
                        </p>
                        <p>
                            We carefully select and test every product in our catalog,
                            ensuring it meets the unique demands of African climates, terrain,
                            and adventures. Whether you&apos;re a weekend camper, an overlander,
                            or a serious mountaineer, MOYO Trail equips you for the journey.
                        </p>
                    </div>

                    {/* Values */}
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                <Heart className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="mb-2 font-heading text-xl font-bold">
                                Built with Heart
                            </h3>
                            <p className="text-muted-foreground">
                                Every product is chosen with genuine passion for the African
                                outdoors and respect for those who explore it.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                <Target className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="mb-2 font-heading text-xl font-bold">
                                African-Focused
                            </h3>
                            <p className="text-muted-foreground">
                                Designed, tested, and optimized specifically for Africa&apos;s
                                unique landscapes and climates.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                <Compass className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="mb-2 font-heading text-xl font-bold">
                                Adventure First
                            </h3>
                            <p className="text-muted-foreground">
                                We&apos;re adventurers ourselves. We only sell gear we&apos;d trust on
                                our own expeditions.
                            </p>
                        </div>
                    </div>

                    {/* Mission */}
                    <div className="rounded-2xl bg-primary p-8 text-primary-foreground lg:p-12">
                        <h2 className="mb-4 font-heading text-3xl font-bold">Our Mission</h2>
                        <p className="text-lg">
                            To equip every African adventurer with premium outdoor gear that
                            empowers them to explore the continent&apos;s breathtaking wilderness
                            safely, comfortably, and sustainably.
                        </p>
                    </div>

                    {/* Contact CTA */}
                    <div className="text-center">
                        <h2 className="font-heading text-2xl font-bold">
                            Join the MOYO Trail Community
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            Have questions? Want to share your adventure story? We&apos;d love to
                            hear from you.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
