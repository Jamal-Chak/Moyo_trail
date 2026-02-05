"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Package, Plus, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface Product {
    id: string;
    name: string;
    price: number;
}

export default function NewBundlePage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        description: "",
        price: "",
        active: true,
        image: ""
    });

    useEffect(() => {
        // Fetch products for selection
        fetch("/api/admin/products")
            .then(res => res.json())
            .then(data => setProducts(data.products || []))
            .catch(() => toast.error("Failed to fetch gear for bundling"));
    }, []);

    const toggleProduct = (id: string) => {
        setSelectedProductIds(prev =>
            prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedProductIds.length < 2) {
            toast.error("A bundle must contain at least 2 items");
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await fetch("/api/admin/bundles", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    productIds: selectedProductIds
                }),
            });

            if (response.ok) {
                toast.success("Adventure Pack assembled!");
                router.push("/admin/bundles");
            } else {
                const data = await response.json();
                toast.error(data.error || "Failed to create pack");
            }
        } catch (error) {
            toast.error("An error occurred during assembly");
        } finally {
            setIsSubmitting(false);
        }
    };

    const originalTotal = products
        .filter(p => selectedProductIds.includes(p.id))
        .reduce((sum, p) => sum + p.price, 0);

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => router.back()} className="text-white hover:bg-neutral-800">
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">New Adventure Pack</h1>
                    <p className="text-muted-foreground text-xs font-black uppercase tracking-widest">Assemble a curated gear set</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2 space-y-6">
                    <Card className="bg-neutral-900 border-neutral-800">
                        <CardHeader className="border-b border-neutral-800 bg-neutral-950/50">
                            <CardTitle className="text-sm font-black uppercase flex items-center gap-2">
                                <Package className="w-4 h-4 text-orange-500" />
                                Pack Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-[10px] font-black uppercase text-muted-foreground">Pack Name</Label>
                                <Input
                                    id="name"
                                    placeholder="e.g. The Serengeti Expedition Kit"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, '-') })}
                                    required
                                    className="bg-neutral-950 border-neutral-800 font-bold"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description" className="text-[10px] font-black uppercase text-muted-foreground">Description</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Tell the story of this gear set..."
                                    rows={4}
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="bg-neutral-950 border-neutral-800"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="price" className="text-[10px] font-black uppercase text-muted-foreground">Bundle Price (ZAR)</Label>
                                    <Input
                                        id="price"
                                        type="number"
                                        placeholder="0.00"
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                        required
                                        className="bg-neutral-950 border-neutral-800 font-black text-orange-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="image" className="text-[10px] font-black uppercase text-muted-foreground">Cover Image URL</Label>
                                    <Input
                                        id="image"
                                        placeholder="https://..."
                                        value={formData.image}
                                        onChange={e => setFormData({ ...formData, image: e.target.value })}
                                        className="bg-neutral-950 border-neutral-800"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-neutral-900 border-neutral-800">
                        <CardHeader className="border-b border-neutral-800 bg-neutral-950/50">
                            <CardTitle className="text-sm font-black uppercase">Select Gear for Pack</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="max-h-[400px] overflow-y-auto divide-y divide-neutral-800">
                                {products.map(product => (
                                    <div
                                        key={product.id}
                                        onClick={() => toggleProduct(product.id)}
                                        className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${selectedProductIds.includes(product.id) ? 'bg-orange-500/10' : 'hover:bg-neutral-800/50'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-4 h-4 border rounded flex items-center justify-center ${selectedProductIds.includes(product.id) ? 'bg-orange-500 border-orange-500' : 'border-neutral-700'}`}>
                                                {selectedProductIds.includes(product.id) && <Plus className="w-3 h-3 text-white" />}
                                            </div>
                                            <span className="text-sm font-bold text-white">{product.name}</span>
                                        </div>
                                        <span className="text-sm text-muted-foreground">{product.price.toLocaleString('en-ZA', { style: 'currency', currency: 'ZAR' })}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="bg-neutral-900 border-neutral-800 sticky top-6">
                        <CardHeader className="border-b border-neutral-800 bg-neutral-950/50">
                            <CardTitle className="text-sm font-black uppercase">Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                            <div className="flex justify-between text-xs text-muted-foreground uppercase font-black">
                                <span>Selected Items</span>
                                <span className="text-white">{selectedProductIds.length}</span>
                            </div>
                            <div className="flex justify-between text-xs text-muted-foreground uppercase font-black">
                                <span>Individual Total</span>
                                <span className="text-white line-through">R {originalTotal.toFixed(2)}</span>
                            </div>
                            <div className="pt-4 border-t border-neutral-800 flex justify-between items-center">
                                <span className="text-xs font-black uppercase text-orange-500">Bundle Price</span>
                                <span className="text-2xl font-black text-white">R {formData.price || '0.00'}</span>
                            </div>
                            {originalTotal > 0 && formData.price && (
                                <div className="bg-emerald-500/10 text-emerald-500 p-2 rounded text-[10px] font-black uppercase text-center tracking-widest">
                                    Customer Saves R {(originalTotal - parseFloat(formData.price)).toFixed(2)}
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black uppercase py-6"
                                disabled={isSubmitting || selectedProductIds.length < 2}
                            >
                                {isSubmitting ? "Assembling..." : "Finalize Adventure Pack"}
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </form>
        </div>
    );
}
