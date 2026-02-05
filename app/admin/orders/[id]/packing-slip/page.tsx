import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatCurrency } from "@/lib/utils";

interface PackingSlipPageProps {
    params: Promise<{ id: string }>;
}

export default async function PackingSlipPage({ params }: PackingSlipPageProps) {
    const { id } = await params;

    const order = await prisma.order.findUnique({
        where: { id },
        include: {
            items: true,
            address: true,
            user: {
                select: { name: true, email: true },
            },
        },
    });

    if (!order) {
        notFound();
    }

    return (
        <div className="bg-white text-black p-8 max-w-4xl mx-auto min-h-screen">
            {/* Header */}
            <div className="flex justify-between items-start border-b-2 border-black pb-8 mb-8">
                <div>
                    <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">MOYO Trail</h1>
                    <p className="text-sm">www.moyotrail.co.za</p>
                    <p className="text-sm">Johannesburg, South Africa</p>
                    <p className="text-sm">support@moyotrail.co.za</p>
                </div>
                <div className="text-right">
                    <h2 className="text-2xl font-bold mb-2 uppercase">Packing Slip</h2>
                    <p className="font-semibold text-lg">Order #{order.id.slice(0, 8).toUpperCase()}</p>
                    <p className="text-sm">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
            </div>

            {/* Addresses */}
            <div className="grid grid-cols-2 gap-12 mb-12">
                <div>
                    <h3 className="font-bold uppercase text-xs mb-3 border-b border-black pb-1">Ship To</h3>
                    <div className="text-sm space-y-1">
                        <p className="font-bold text-base">{order.address?.fullName}</p>
                        <p>{order.address?.addressLine1}</p>
                        {order.address?.addressLine2 && <p>{order.address?.addressLine2}</p>}
                        <p>{order.address?.city}, {order.address?.postalCode}</p>
                        <p>{order.address?.country}</p>
                        <p className="pt-2">{order.address?.phone}</p>
                    </div>
                </div>
                <div>
                    <h3 className="font-bold uppercase text-xs mb-3 border-b border-black pb-1">Customer Details</h3>
                    <div className="text-sm space-y-1">
                        <p>{order.user?.name}</p>
                        <p>{order.user?.email}</p>
                        <p className="pt-4 italic">Payment: {order.paymentMethod}</p>
                    </div>
                </div>
            </div>

            {/* Items Table */}
            <div className="mb-12">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b-2 border-black text-left">
                            <th className="py-2 font-bold uppercase text-xs">SKU</th>
                            <th className="py-2 font-bold uppercase text-xs">Description</th>
                            <th className="py-2 text-center font-bold uppercase text-xs">Qty</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {order.items.map((item) => (
                            <tr key={item.id}>
                                <td className="py-4 text-sm font-mono">{(item.productId ?? 'N/A').slice(-6).toUpperCase()}</td>
                                <td className="py-4">
                                    <p className="font-bold">{item.name}</p>
                                    <p className="text-xs text-gray-500 italic">Check for all accessories included</p>
                                </td>
                                <td className="py-4 text-center font-bold text-lg">{item.quantity}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Footer / Notes */}
            <div className="mt-auto pt-12 border-t border-gray-300">
                <div className="grid grid-cols-2 gap-8">
                    <div>
                        <h4 className="font-bold uppercase text-[10px] mb-2">Special Instructions</h4>
                        <div className="border border-black h-24 p-2 text-sm italic text-gray-400">
                            No special instructions provided.
                        </div>
                    </div>
                    <div className="flex flex-col justify-end items-end text-right">
                        <p className="text-sm font-bold">Gear Up for Africa.</p>
                        <p className="text-[10px] text-gray-500">Thank you for choosing MOYO Trail for your expedition gear.</p>
                    </div>
                </div>
            </div>

            {/* Print Styles */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    body { -webkit-print-color-adjust: exact; }
                    .no-print { display: none !important; }
                    @page { margin: 1.5cm; }
                }
            `}} />

            <div className="fixed bottom-8 right-8 no-print">
                <button
                    onClick={() => window.print()}
                    className="bg-black text-white px-6 py-3 rounded-full font-bold shadow-2xl hover:bg-neutral-800 transition-colors"
                >
                    Print Packing Slip
                </button>
            </div>
        </div>
    );
}
