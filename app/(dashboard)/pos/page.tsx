import { getProducts } from '@/services/products';
import POSClient from './pos-client';

export default async function POSPage() {
    const products = await getProducts();

    return <POSClient initialProducts={products} />;
}
