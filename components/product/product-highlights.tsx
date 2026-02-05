import { Check } from "lucide-react";

interface ProductHighlightsProps {
    highlights: string[];
}

export function ProductHighlights({ highlights }: ProductHighlightsProps) {
    if (!highlights || highlights.length === 0) return null;

    return (
        <div className="my-6">
            <h3 className="mb-3 font-heading text-lg font-bold">
                Key Features
            </h3>
            <ul className="space-y-2">
                {highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span className="text-sm">{highlight}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
