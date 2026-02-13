'use client'

import { useState, useMemo } from 'react';
import { Product, CartItem } from '@/types';
import { processSale } from '@/actions/sales';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Search, ShoppingCart, Trash2, CreditCard, Banknote, Package, Plus, Minus } from 'lucide-react';

export default function POSClient({ initialProducts }: { initialProducts: Product[] }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [lastSaleId, setLastSaleId] = useState<string | null>(null);

    const filteredProducts = initialProducts.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.includes(searchTerm)
    );

    const addToCart = (product: Product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (id: string) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id: string, delta: number) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.quantity + delta); // Min 1, removal separate
                // Check stock
                const product = initialProducts.find(p => p.id === id);
                if (product && newQty > product.stock) return item; // limit to stock
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0), [cart]);

    const handleCheckout = async (method: 'cash' | 'card') => {
        setIsCheckingOut(true);
        const result = await processSale(cart, method);
        if (result.success) {
            setLastSaleId(result.saleId);
            setCart([]);
            // Optionally show receipt modal or link
        } else {
            alert(result.error);
        }
        setIsCheckingOut(false);
    };

    if (lastSaleId) {
        return (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
                <div className="rounded-full bg-primary text-primary-foreground p-6">
                    <ShoppingCart className="h-12 w-12" />
                </div>
                <h2 className="text-2xl font-bold">Sale Completed!</h2>
                <p className="text-muted-foreground">Transaction ID: {lastSaleId}</p>
                <div className="flex gap-4">
                    <Button variant="outline" onClick={() => window.print()}>Print Receipt</Button>
                    <Button onClick={() => setLastSaleId(null)}>New Sale</Button>
                </div>
            </div>
        )
    }

    return (
        <div className="flex h-[calc(100vh-8rem)] gap-6">
            {/* Product Grid */}
            <div className="flex-1 flex flex-col gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        className="pl-9 h-12 text-lg"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        autoFocus
                    />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pr-2 pb-2">
                    {filteredProducts.map(product => (
                        <Card
                            key={product.id}
                            className={`cursor-pointer transition-all hover:scale-105 active:scale-95 border-2 ${product.stock === 0 ? 'opacity-50 grayscale' : 'hover:border-primary'} flex flex-col`}
                            onClick={() => product.stock > 0 && addToCart(product)}
                        >
                            <div className="aspect-video w-full bg-muted relative">
                                {product.image ? (
                                    <img src={product.image} alt={product.name} className="object-cover w-full h-full" />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                                        <Package className="h-8 w-8 opacity-20" />
                                    </div>
                                )}
                                <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm rounded-full px-2 py-0.5 text-xs font-bold shadow-sm">
                                    ${product.price}
                                </div>
                            </div>
                            <CardContent className="p-3 text-center flex-1 flex flex-col justify-between">
                                <div className="font-semibold text-sm line-clamp-2">{product.name}</div>
                                <div className={`text-xs mt-1 ${product.stock > 0 ? 'text-muted-foreground' : 'text-destructive font-medium'}`}>
                                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Cart Sidebar */}
            <div className="w-[350px] flex flex-col border rounded-lg bg-card shadow-sm h-full">
                <div className="p-4 border-b font-semibold flex items-center justify-between bg-muted/20">
                    <span>Current Sale</span>
                    <span className="text-muted-foreground text-sm">{cart.reduce((Acc, i) => Acc + i.quantity, 0)} items</span>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-muted-foreground opacity-50 space-y-2">
                            <ShoppingCart className="h-12 w-12" />
                            <p>Cart is empty</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="flex justify-between items-start gap-2 shadow-sm p-3 rounded-lg border bg-background">
                                <div className="flex-1">
                                    <div className="font-medium text-sm line-clamp-1">{item.name}</div>
                                    <div className="text-xs text-muted-foreground">${item.price.toFixed(2)} x {item.quantity}</div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <div className="font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</div>
                                    <div className="flex items-center gap-1">
                                        <Button size="icon" variant="outline" className="h-6 w-6" onClick={() => updateQuantity(item.id, -1)} disabled={item.quantity <= 1}>
                                            <Minus className="h-3 w-3" />
                                        </Button>
                                        <span className="w-4 text-center text-xs font-medium">{item.quantity}</span>
                                        <Button size="icon" variant="outline" className="h-6 w-6" onClick={() => updateQuantity(item.id, 1)}>
                                            <Plus className="h-3 w-3" />
                                        </Button>
                                        <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive hover:bg-destructive/10" onClick={() => removeFromCart(item.id)}>
                                            <Trash2 className="h-3 w-3" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-4 border-t bg-muted/20 space-y-4">
                    <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Tax (10%)</span>
                            <span>${(cartTotal * 0.1).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold pt-2 border-t mt-2">
                            <span>Total</span>
                            <span>${(cartTotal * 1.1).toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <Button
                            className="w-full"
                            size="lg"
                            disabled={cart.length === 0 || isCheckingOut}
                            onClick={() => handleCheckout('cash')}
                        >
                            <Banknote className="mr-2 h-4 w-4" />
                            Cash
                        </Button>
                        <Button
                            className="w-full"
                            size="lg"
                            disabled={cart.length === 0 || isCheckingOut}
                            onClick={() => handleCheckout('card')}
                            variant="outline"
                        >
                            <CreditCard className="mr-2 h-4 w-4" />
                            Card
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
