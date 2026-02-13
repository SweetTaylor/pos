import { readJSON, writeJSON } from './storage';
import { Product } from '@/types';

const PRODUCTS_FILE = 'products.json';

export async function getProducts(): Promise<Product[]> {
    return await readJSON<Product>(PRODUCTS_FILE);
}

export async function getProduct(id: string): Promise<Product | undefined> {
    const products = await getProducts();
    return products.find((product) => product.id === id);
}

export async function createProduct(product: Omit<Product, 'id'>): Promise<Product> {
    const products = await getProducts();
    const newProduct: Product = {
        ...product,
        id: crypto.randomUUID(),
    };
    products.push(newProduct);
    await writeJSON(PRODUCTS_FILE, products);
    return newProduct;
}

export async function updateProduct(id: string, updates: Partial<Omit<Product, 'id'>>): Promise<Product | null> {
    const products = await getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;

    products[index] = { ...products[index], ...updates };
    await writeJSON(PRODUCTS_FILE, products);
    return products[index];
}

export async function deleteProduct(id: string): Promise<void> {
    const products = await getProducts();
    const newProducts = products.filter(p => p.id !== id);
    await writeJSON(PRODUCTS_FILE, newProducts);
}
