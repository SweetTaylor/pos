import { getSale } from '@/services/sales';
import ReceiptView from './receipt-view';

export default async function ReceiptPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const sale = await getSale(id);

    if (!sale) {
        return <div>Receipt not found</div>;
    }

    return <ReceiptView sale={sale} />;
}
