import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";

interface ProductInfoProps {
    shortDescription?: string | null;
    description: string;
    specs?: any; // JSON
    shippingInfo?: string | null;
    returnInfo?: string | null;
}

export function ProductInfo({ shortDescription, description, specs, shippingInfo, returnInfo }: ProductInfoProps) {
    return (
        <div className="space-y-6">
            <div className="prose prose-sm text-muted-foreground">
                {shortDescription && <p className="lead text-lg text-foreground font-medium">{shortDescription}</p>}
                {!shortDescription && <p>{description.substring(0, 150)}...</p>}
            </div>

            <Accordion type="single" collapsible className="w-full" defaultValue="description">
                <AccordionItem value="description">
                    <AccordionTrigger>Description</AccordionTrigger>
                    <AccordionContent>
                        <div className="prose prose-sm max-w-none text-muted-foreground">
                            {description}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="specs">
                    <AccordionTrigger>Specifications</AccordionTrigger>
                    <AccordionContent>
                        {specs ? (
                            <div className="divide-y">
                                {Object.entries(specs).map(([key, value]) => (
                                    <div key={key} className="flex items-center justify-between py-3 text-sm">
                                        <dt className="font-medium text-foreground">{key}</dt>
                                        <dd className="text-muted-foreground ml-4 text-right">{String(value)}</dd>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground">No specifications available.</p>
                        )}
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="shipping">
                    <AccordionTrigger>Shipping & Returns</AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-4 text-sm text-muted-foreground">
                            {shippingInfo ? (
                                <p>{shippingInfo}</p>
                            ) : (
                                <>
                                    <p>Free shipping on orders over R1000 across South Africa.</p>
                                    <p>Deliveries to major centers within 2-4 working days.</p>
                                </>
                            )}
                            {returnInfo ? (
                                <p>{returnInfo}</p>
                            ) : (
                                <p>30-day return policy for unused items in original packaging.</p>
                            )}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
