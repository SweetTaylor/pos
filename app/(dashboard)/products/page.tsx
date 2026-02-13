import { getProducts } from '@/services/products';
import ProductList from './product-list';

export default async function ProductsPage() {
    const products = await getProducts();

    return <ProductList initialProducts={products} />;
}
