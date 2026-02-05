"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Play } from "lucide-react";

interface MediaItem {
    id: string;
    url: string;
    altText?: string | null;
    type: string;
}

interface ImageGalleryProps {
    images: MediaItem[];
    productName: string;
}

export function ImageGallery({ images, productName }: ImageGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const selectedMedia = images[selectedIndex];

    if (!images.length) return <div className="aspect-square bg-muted rounded-lg" />;

    return (
        <div className="space-y-4">
            {/* Main Media Area */}
            <div className="relative aspect-square overflow-hidden rounded-lg bg-black border shadow-inner">
                {selectedMedia?.type === 'VIDEO' ? (
                    <div className="flex h-full w-full items-center justify-center bg-black">
                        {selectedMedia.url.includes('youtube.com') || selectedMedia.url.includes('youtu.be') ? (
                            <iframe
                                src={selectedMedia.url.includes('youtube.com')
                                    ? selectedMedia.url.replace('watch?v=', 'embed/')
                                    : `https://www.youtube.com/embed/${selectedMedia.url.split('/').pop()}`
                                }
                                className="h-full w-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        ) : (
                            <video
                                src={selectedMedia.url}
                                controls
                                className="h-full w-full object-contain"
                                poster={images.find(img => img.type === 'IMAGE')?.url}
                            />
                        )}
                    </div>
                ) : (
                    <Image
                        src={selectedMedia?.url || "/placeholder.png"}
                        alt={selectedMedia?.altText || productName}
                        fill
                        className="object-cover transition-all"
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-4 gap-4">
                    {images.map((media, index) => (
                        <button
                            key={media.id}
                            onClick={() => setSelectedIndex(index)}
                            className={cn(
                                "group relative aspect-square overflow-hidden rounded-md bg-muted border-2 transition-all",
                                selectedIndex === index
                                    ? "border-primary ring-2 ring-primary/20"
                                    : "border-transparent opacity-70 hover:opacity-100"
                            )}
                        >
                            <Image
                                src={media.url}
                                alt={media.altText || `${productName} view ${index + 1}`}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 25vw, 12vw"
                            />
                            {media.type === 'VIDEO' && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                                    <div className="bg-white/90 rounded-full p-1.5 shadow-sm transform transition-transform group-hover:scale-110">
                                        <Play className="h-3 w-3 fill-black text-black" />
                                    </div>
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
