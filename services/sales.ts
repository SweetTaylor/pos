import { readJSON, writeJSON } from './storage';
import { Sale, CartItem } from '@/types';
import { updateProduct, getProduct } from './products';

const SALES_FILE = 'sales.json';

export async function getSales(): Promise<Sale[]> {
    return await readJSON<Sale>(SALES_FILE);
}

export async function getSale(id: string): Promise<Sale | undefined> {
    const sales = await getSales();
    return sales.find(s => s.id === id);
}

export async function deleteSale(id: string): Promise<void> {
    const sales = await getSales();
    const newSales = sales.filter(s => s.id !== id);
    await writeJSON(SALES_FILE, newSales);
}

// Basic transaction support using file locking would be needed for real app, 
// here we just sequentialize in the action or hope for the best in single-user demo.
export async function createSale(items: CartItem[], paymentMethod: 'cash' | 'card' = 'cash'): Promise<Sale> {
    const sales = await getSales();

    // Calculate total and verify stock
    let total = 0;
    for (const item of items) {
        const product = await getProduct(item.id);
        if (!product) throw new Error(`Product ${item.name} not found`);
        if (product.stock < item.quantity) throw new Error(`Insufficient stock for ${product.name}`);

        total += item.price * item.quantity;
    }

    // Deduct stock
    for (const item of items) {
        const product = await getProduct(item.id);
        if (product) {
            await updateProduct(item.id, { stock: product.stock - item.quantity });
        }
    }

    const sale: Sale = {
        id: crypto.randomUUID(),
        items,
        total,
        date: new Date().toISOString(),
        paymentMethod,
    };

    sales.push(sale);
    await writeJSON(SALES_FILE, sales);
    return sale;
}
