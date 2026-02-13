'use server'

import { revalidatePath } from 'next/cache';
import { createSale } from '@/services/sales';
import { CartItem } from '@/types';

export async function processSale(items: CartItem[], paymentMethod: 'cash' | 'card') {
    if (!items || items.length === 0) {
        return { error: 'Cart is empty' };
    }

    try {
        const sale = await createSale(items, paymentMethod);
        revalidatePath('/pos');
        revalidatePath('/products');
        revalidatePath('/'); // Dashboard stats
        return { success: true, saleId: sale.id };
    } catch (e: any) {
        return { error: e.message || 'Failed to process sale' };
    }
}

export async function removeSale(id: string, formData: FormData) {
    // Reverst stock logic could go here technically, but for now just deleting record.
    // To properly revert, we'd need to fetch the sale, iterate items, and add back to stock.
    // Let's do that for a robust implementation.

    // logic moved to action to keep service simple data access if we want, 
    // or we can import services.

    // We need to import helper functions.
    // Since we are in the action, we can compose services.

    // Let's implement it:
    const { getSale, deleteSale } = await import('@/services/sales');
    const { getProduct, updateProduct } = await import('@/services/products');

    const sale = await getSale(id);
    if (!sale) return;

    // Revert stock
    for (const item of sale.items) {
        const product = await getProduct(item.id);
        if (product) {
            await updateProduct(item.id, { stock: product.stock + item.quantity });
        }
    }

    await deleteSale(id);
    revalidatePath('/sales');
    revalidatePath('/products');
    revalidatePath('/');
}
