"use client";

import { useState } from "react";
import { Star, User, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ReviewForm } from "./review-form";

interface Review {
    id: string;
    rating: number;
    title?: string | null;
    comment?: string | null;
    verified: boolean;
    user: {
        name?: string | null;
    };
    images?: {
        id: string;
        url: string;
        type: string;
    }[];
    createdAt: Date;
}

interface ReviewsSectionProps {
    reviews: Review[];
    productId: string;
}

export function ReviewsSection({ reviews, productId }: ReviewsSectionProps) {
    const [showForm, setShowForm] = useState(false);

    const averageRating = reviews.length
        ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
        : 0;

    const ratingCounts = [5, 4, 3, 2, 1].map(stars => ({
        stars,
        count: reviews.filter(r => r.rating === stars).length,
        percentage: reviews.length ? (reviews.filter(r => r.rating === stars).length / reviews.length) * 100 : 0
    }));

    return (
        <div className="space-y-8">
            <h2 className="font-heading text-2xl font-bold">Customer Reviews</h2>

            <div className="grid gap-12 lg:grid-cols-3">
                {/* Rating Summary */}
                <div className="space-y-6 lg:col-span-1">
                    <div className="flex items-center gap-4">
                        <div className="text-5xl font-bold">{averageRating.toFixed(1)}</div>
                        <div className="space-y-1">
                            <div className="flex text-yellow-500">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-5 w-5 ${i < Math.round(averageRating) ? "fill-current" : "text-muted"
                                            }`}
                                    />
                                ))}
                            </div>
                            <p className="text-sm text-muted-foreground">{reviews.length} reviews</p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {ratingCounts.map((item) => (
                            <div key={item.stars} className="flex items-center gap-2 text-sm">
                                <span className="w-4 font-medium">{item.stars}</span>
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                <Progress value={item.percentage} className="h-2 flex-1" />
                                <span className="w-8 text-right text-muted-foreground">{item.count}</span>
                            </div>
                        ))}
                    </div>

                    <Button
                        className="w-full"
                        variant={showForm ? "outline" : "default"}
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? "Cancel Review" : "Write a Review"}
                    </Button>

                    {showForm && (
                        <div className="mt-6">
                            <ReviewForm productId={productId} />
                        </div>
                    )}
                </div>

                {/* Reviews List */}
                <div className="space-y-6 lg:col-span-2">
                    {reviews.length === 0 ? (
                        <div className="flex h-40 items-center justify-center rounded-lg border border-dashed bg-muted/50">
                            <p className="text-muted-foreground">No reviews yet. Be the first to share your thoughts!</p>
                        </div>
                    ) : (
                        reviews.map((review) => (
                            <div key={review.id} className="border-b pb-6 last:border-0 last:pb-0">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-2">
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback>
                                                <User className="h-4 w-4" />
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium text-sm">{review.user.name || "Anonymous"}</p>
                                            <div className="flex items-center gap-2">
                                                <div className="flex text-yellow-500">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star
                                                            key={i}
                                                            className={`h-3 w-3 ${i < review.rating ? "fill-current" : "text-muted"
                                                                }`}
                                                        />
                                                    ))}
                                                </div>
                                                <span className="text-xs text-muted-foreground">
                                                    {new Date(review.createdAt).toLocaleDateString()}
                                                </span>
                                                {review.verified && (
                                                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                                                        <Check className="h-3 w-3" />
                                                        Verified Buyer
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {review.title && <h4 className="mt-2 font-medium">{review.title}</h4>}
                                {review.comment && (
                                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                        {review.comment}
                                    </p>
                                )}

                                {/* Review Media */}
                                {review.images && review.images.length > 0 && (
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {review.images.map((image) => (
                                            <div key={image.id} className="relative h-20 w-20 overflow-hidden rounded-md border bg-muted">
                                                {image.type === 'VIDEO' ? (
                                                    <div className="flex h-full w-full items-center justify-center bg-black">
                                                        <Play className="h-4 w-4 text-white fill-white" />
                                                    </div>
                                                ) : (
                                                    <Image
                                                        src={image.url}
                                                        alt="Review"
                                                        fill
                                                        className="object-cover"
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

import { Play } from "lucide-react";
import Image from "next/image";
