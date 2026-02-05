"use client";

import * as React from "react";
import { Suspense } from "react";
import { Search, Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

export interface SearchInputProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
    debounceMs?: number;
}

function SearchInputInner({
    debounceMs = 300,
    className,
    ...props
}: SearchInputProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentQuery = searchParams?.get('q') || '';

    const [value, setValue] = React.useState(currentQuery);
    const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

    // Update local state when URL query changes externally
    React.useEffect(() => {
        if (value !== currentQuery) {
            setValue(currentQuery);
        }
    }, [currentQuery]);

    React.useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            const params = new URLSearchParams(searchParams?.toString());
            if (newValue) {
                params.set("q", newValue);
            } else {
                params.delete("q");
            }
            router.push(`/shop?${params.toString()}`);
        }, debounceMs);
    };

    return (
        <div className={cn("relative", className)}>
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-neutral-500 dark:text-neutral-400" />
            <input
                type="search"
                className={cn(
                    "flex h-9 w-full rounded-md border border-neutral-200 bg-white px-9 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 dark:bg-neutral-950 dark:placeholder:text-neutral-400 dark:focus-visible:ring-neutral-300",
                    className
                )}
                placeholder="Search products..."
                onChange={handleChange}
                value={value}
                {...props}
            />
        </div>
    );
}

function SearchInputFallback({ className }: { className?: string }) {
    return (
        <div className={cn("relative", className)}>
            <Loader2 className="absolute left-2.5 top-2.5 h-4 w-4 animate-spin text-neutral-500 dark:text-neutral-400" />
            <input
                type="search"
                className={cn(
                    "flex h-9 w-full rounded-md border border-neutral-200 bg-white px-9 py-1 text-sm shadow-sm transition-colors placeholder:text-neutral-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 dark:bg-neutral-950 dark:placeholder:text-neutral-400",
                    className
                )}
                placeholder="Search products..."
                disabled
            />
        </div>
    );
}

export function SearchInput(props: SearchInputProps) {
    return (
        <Suspense fallback={<SearchInputFallback className={props.className} />}>
            <SearchInputInner {...props} />
        </Suspense>
    );
}
