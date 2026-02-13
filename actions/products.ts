'use server'

import { revalidatePath } from 'next/cache';
import { createProduct, deleteProduct, getProduct, updateProduct, getProducts } from '@/services/products';

export async function addProduct(formData: FormData) {
    const name = formData.get('name') as string;
    const category = formData.get('category') as string;
    const price = parseFloat(formData.get('price') as string);
    const stock = parseInt(formData.get('stock') as string);
    const image = formData.get('image') as string;

    if (!name || isNaN(price) || isNaN(stock)) {
        return { error: 'Invalid input' };
    }

    await createProduct({
        name,
        category,
        price,
        stock,
        image,
    });

    revalidatePath('/products');
    return { success: true };
}

export async function editProduct(id: string, formData: FormData) {
    const name = formData.get('name') as string;
    const category = formData.get('category') as string;
    const price = parseFloat(formData.get('price') as string);
    const stock = parseInt(formData.get('stock') as string);
    const image = formData.get('image') as string;

    if (!name || isNaN(price) || isNaN(stock)) {
        return { error: 'Invalid input' };
    }

    await updateProduct(id, {
        name,
        category,
        price,
        stock,
        image,
    });

    revalidatePath('/products');
    return { success: true };
}

export async function removeProduct(id: string) {
    await deleteProduct(id);
    revalidatePath('/products');
}
