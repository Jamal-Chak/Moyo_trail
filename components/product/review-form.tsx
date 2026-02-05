"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitReview } from "@/app/shop/[slug]/actions";
import { toast } from "sonner";

interface ReviewFormProps {
    productId: string;
}

export function ReviewForm({ productId }: ReviewFormProps) {
    const [rating, setRating] = useState(5);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    async function handleSubmit(formData: FormData) {
        setIsSubmitting(true);
        formData.append("rating", rating.toString());

        const result = await submitReview(productId, formData);
        setIsSubmitting(false);

        if (result?.error) {
            toast.error(result.error);
        } else {
            toast.success("Review submitted successfully!");
            setIsSubmitted(true);
        }
    }

    if (isSubmitted) {
        return (
            <div className="rounded-lg bg-green-50 p-6 text-center dark:bg-green-950/30">
                <h3 className="text-lg font-semibold text-green-800 dark:text-green-300">Thank You!</h3>
                <p className="mt-2 text-green-700 dark:text-green-400">Your review has been submitted and is now live.</p>
            </div>
        );
    }

    return (
        <form action={handleSubmit} className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Write a Review</h3>

            <div className="space-y-2">
                <label className="text-sm font-medium">Rating</label>
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="focus:outline-none"
                        >
                            <Star
                                className={`h-6 w-6 ${star <= rating
                                    ? "fill-yellow-500 text-yellow-500"
                                    : "text-neutral-300 dark:text-neutral-700"
                                    } transition-colors`}
                            />
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">Review Title</label>
                <Input
                    id="title"
                    name="title"
                    placeholder="Example: Great quality, highly recommend!"
                    required
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="comment" className="text-sm font-medium">Your Review</label>
                <Textarea
                    id="comment"
                    name="comment"
                    placeholder="Tell us about your experience with this product..."
                    rows={4}
                    required
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Add Photos or Video</label>
                <div className="flex flex-col gap-2">
                    <Input
                        type="file"
                        name="media"
                        multiple
                        accept="image/*,video/*"
                        className="cursor-pointer bg-muted/30"
                    />
                    <p className="text-[10px] text-muted-foreground uppercase font-semibold">Max 5 files. Support Gear imagery!</p>
                </div>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Review"}
            </Button>
        </form>
    );
}
