'use client'

import { Sale } from '@/types';
import { useEffect } from 'react';

export default function ReceiptView({ sale }: { sale: Sale }) {
    useEffect(() => {
        window.print();
    }, []);

    return (
        <div className="max-w-[300px] mx-auto p-4 font-mono text-sm bg-white text-black">
            <div className="text-center mb-4">
                <h1 className="font-bold text-xl">Shop</h1>
                <p>123 High Street</p>
                <p>New York, NY 10001</p>
                <p>Tel: (555) 123-4567</p>
            </div>

            <div className="border-b border-dashed border-black mb-4 pb-2">
                <div className="flex justify-between">
                    <span>Date:</span>
                    <span>{new Date(sale.date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                    <span>Time:</span>
                    <span>{new Date(sale.date).toLocaleTimeString()}</span>
                </div>
                <div className="flex justify-between">
                    <span>Receipt No:</span>
                    <span>{sale.id.slice(0, 8)}</span>
                </div>
            </div>

            <div className="space-y-2 mb-4">
                {sale.items.map((item, i) => (
                    <div key={i} className="flex justify-between">
                        <div>
                            <div>{item.name}</div>
                            <div className="text-xs">{item.quantity} x ${item.price.toFixed(2)}</div>
                        </div>
                        <div>${(item.quantity * item.price).toFixed(2)}</div>
                    </div>
                ))}
            </div>

            <div className="border-t border-dashed border-black pt-2 mb-4">
                <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>${sale.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs mt-1">
                    <span>Payment Method</span>
                    <span className="uppercase">{sale.paymentMethod}</span>
                </div>
            </div>

            <div className="text-center text-xs mt-8">
                <p>Thank you for your business!</p>
                <p>Please keep this receipt for returns.</p>
            </div>

            <style jsx global>{`
                @media print {
                    @page { margin: 0; }
                    body { margin: 1.6cm; }
                }
            `}</style>
        </div>
    );
}
