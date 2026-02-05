"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Package, Edit2, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";
import Image from "next/image";

interface Bundle {
    id: string;
    name: string;
    slug: string;
    price: number;
    active: boolean;
    image: string | null;
    products: {
        product: {
            name: string;
            price: number;
        }
    }[];
}

export default function BundlesPage() {
    const [bundles, setBundles] = useState<Bundle[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchBundles();
    }, []);

    const fetchBundles = async () => {
        try {
            const response = await fetch("/api/admin/bundles");
            const data = await response.json();
            if (response.ok) {
                setBundles(data);
            }
        } catch (error) {
            toast.error("Failed to fetch adventure packs");
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) return <div className="p-8 text-center text-white">Loading gear sets...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">Adventure Packs</h1>
                    <p className="text-muted-foreground text-sm uppercase font-semibold">Curated gear bundles with special pricing</p>
                </div>
                <Link href="/admin/bundles/new">
                    <Button className="bg-orange-600 hover:bg-orange-700">
                        <Plus className="mr-2 h-4 w-4" />
                        Create Pack
                    </Button>
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {bundles.length === 0 ? (
                    <Card className="col-span-full border-dashed bg-transparent border-neutral-800">
                        <CardContent className="p-12 text-center text-muted-foreground font-bold uppercase tracking-widest text-xs">
                            <Package className="mx-auto h-12 w-12 mb-4 opacity-10" />
                            <p>No adventure packs found. Bundle your best gear!</p>
                        </CardContent>
                    </Card>
                ) : (
                    bundles.map((bundle) => {
                        const originalTotal = bundle.products.reduce((sum, p) => sum + p.product.price, 0);
                        const savings = originalTotal - bundle.price;
                        const savingsPercent = (savings / originalTotal) * 100;

                        return (
                            <Card key={bundle.id} className="overflow-hidden bg-neutral-900 border-neutral-800 group hover:border-orange-500/50 transition-all">
                                <div className="relative aspect-video w-full bg-neutral-950">
                                    {bundle.image ? (
                                        <Image
                                            src={bundle.image}
                                            alt={bundle.name}
                                            fill
                                            className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                        />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-neutral-700">
                                            <Package className="w-12 h-12" />
                                        </div>
                                    )}
                                    <div className="absolute top-2 right-2 flex gap-1">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${bundle.active ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
                                            {bundle.active ? 'Active' : 'Inactive'}
                                        </span>
                                        <span className="bg-orange-500 text-white px-2 py-0.5 rounded text-[10px] font-black uppercase">
                                            {Math.round(savingsPercent)}% SAVING
                                        </span>
                                    </div>
                                </div>
                                <CardContent className="p-5">
                                    <h3 className="text-lg font-black text-white mb-1 group-hover:text-orange-500 transition-colors">{bundle.name}</h3>
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="text-xl font-bold text-white">{formatCurrency(bundle.price)}</span>
                                        <span className="text-sm text-muted-foreground line-through">{formatCurrency(originalTotal)}</span>
                                    </div>

                                    <div className="space-y-2 mb-6">
                                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Included Gear:</p>
                                        {bundle.products.map((p, i) => (
                                            <div key={i} className="text-xs text-neutral-400 flex items-center gap-2">
                                                <div className="w-1 h-1 bg-orange-500 rounded-full" />
                                                {p.product.name}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" className="flex-1 bg-neutral-800 border-neutral-700 hover:bg-neutral-700 text-white font-bold uppercase text-[10px]">
                                            <Edit2 className="w-3 h-3 mr-2" />
                                            Edit
                                        </Button>
                                        <Button variant="outline" size="sm" className="bg-neutral-800 border-neutral-700 hover:bg-neutral-700 text-neutral-400 hover:text-white">
                                            <Trash2 className="w-3 h-3" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })
                )}
            </div>
        </div>
    );
}
