'use client'

import { useState } from 'react';
import { Product } from '@/types';
import { addProduct, removeProduct, editProduct } from '@/actions/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Plus, Trash2, Edit, Package, Search } from 'lucide-react';

export default function ProductList({ initialProducts }: { initialProducts: Product[] }) {
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = initialProducts.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Products</h2>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search products..."
                            className="pl-8 w-[200px] sm:w-[300px]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button onClick={() => setIsAdding(!isAdding)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Product
                    </Button>
                </div>
            </div>

            {isAdding && (
                <Card className="border-secondary bg-secondary/50">
                    <CardHeader>
                        <CardTitle>Add New Product</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form action={async (formData) => {
                            await addProduct(formData);
                            setIsAdding(false);
                        }} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Input name="name" placeholder="Product Name" required />
                                <Input name="category" placeholder="Category" required />
                                <Input name="price" type="number" step="0.01" placeholder="Price" required />
                                <Input name="stock" type="number" placeholder="Stock" required />
                                <Input name="image" placeholder="Image URL (optional)" />
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                                <Button type="submit">Save Product</Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                    <Card key={product.id} className="overflow-hidden flex flex-col">
                        <div className="aspect-square w-full bg-muted relative">
                            {product.image ? (
                                <img src={product.image} alt={product.name} className="object-cover w-full h-full" />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                                    <Package className="h-12 w-12 opacity-20" />
                                </div>
                            )}
                            <div className="absolute top-2 right-2 flex gap-1">
                                <Button size="icon" variant="secondary" className="h-8 w-8 opacity-90" onClick={() => setEditingId(product.id)}>
                                    <Edit className="h-4 w-4" />
                                </Button>
                                <form action={async () => {
                                    if (confirm('Delete this product?')) {
                                        await removeProduct(product.id);
                                    }
                                }}>
                                    <Button size="icon" variant="destructive" className="h-8 w-8 opacity-90">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </form>
                            </div>
                        </div>

                        <CardContent className="p-4 flex-1">
                            {editingId === product.id ? (
                                <form action={async (formData) => {
                                    await editProduct(product.id, formData);
                                    setEditingId(null);
                                }} className="space-y-2">
                                    <Input name="name" defaultValue={product.name} placeholder="Name" />
                                    <Input name="category" defaultValue={product.category} placeholder="Category" />
                                    <div className="flex gap-2">
                                        <Input name="price" type="number" step="0.01" defaultValue={product.price} placeholder="Price" />
                                        <Input name="stock" type="number" defaultValue={product.stock} placeholder="Stock" />
                                    </div>
                                    <Input name="image" defaultValue={product.image} placeholder="Image URL" />
                                    <div className="flex justify-end gap-2 mt-2">
                                        <Button size="sm" variant="ghost" type="button" onClick={() => setEditingId(null)}>Cancel</Button>
                                        <Button size="sm" type="submit">Save</Button>
                                    </div>
                                </form>
                            ) : (
                                <>
                                    <h3 className="font-semibold truncate" title={product.name}>{product.name}</h3>
                                    <p className="text-sm text-muted-foreground">{product.category}</p>
                                    <div className="mt-2 flex items-center justify-between">
                                        <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
                                        <span className={`text-xs px-2 py-1 rounded-full border ${product.stock > 0 ? 'bg-secondary text-secondary-foreground border-transparent' : 'bg-transparent text-muted-foreground border-dashed border-input'}`}>
                                            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                                        </span>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                ))}
                {filteredProducts.length === 0 && (
                    <div className="col-span-full py-12 text-center text-muted-foreground">
                        No products found.
                    </div>
                )}
            </div>
        </div>
    );
}
