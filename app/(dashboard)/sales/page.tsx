import Link from 'next/link';
import { getSales } from '@/services/sales';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, Trash2 } from 'lucide-react';
import { removeSale } from '@/actions/sales';

export default async function SalesHistoryPage() {
    const sales = await getSales();
    // Sort by newest first
    const sortedSales = [...sales].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Sales History</h2>

            <Card>
                <CardHeader>
                    <CardTitle>Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <table className="w-full caption-bottom text-sm text-left">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">ID</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Date</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Items</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Total</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Method</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {sortedSales.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="p-4 text-center text-muted-foreground">No sales recorded yet.</td>
                                    </tr>
                                ) : (
                                    sortedSales.map((sale) => (
                                        <tr key={sale.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <td className="p-4 align-middle font-mono text-xs">{sale.id.slice(0, 8)}...</td>
                                            <td className="p-4 align-middle">{new Date(sale.date).toLocaleString()}</td>
                                            <td className="p-4 align-middle">{sale.items.reduce((acc, i) => acc + i.quantity, 0)} items</td>
                                            <td className="p-4 align-middle font-bold">${sale.total.toFixed(2)}</td>
                                            <td className="p-4 align-middle uppercase text-xs">{sale.paymentMethod}</td>
                                            <td className="p-4 align-middle text-right flex justify-end gap-2">
                                                <Link href={`/receipt/${sale.id}`} target="_blank">
                                                    <Button size="sm" variant="outline">
                                                        <Eye className="mr-2 h-4 w-4" />
                                                        View
                                                    </Button>
                                                </Link>
                                                <form action={removeSale.bind(null, sale.id)}>
                                                    <Button size="sm" variant="destructive">
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Delete
                                                    </Button>
                                                </form>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
