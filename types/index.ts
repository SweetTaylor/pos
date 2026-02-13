export type Role = 'admin' | 'cashier';

export interface User {
    id: string;
    name: string;
    email: string;
    passwordHash: string; // Ideally hashed, but for this demo/mock we might store plain or simple hash
    role: Role;
    createdAt: string;
}

export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    image?: string;
    barcode?: string;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface Sale {
    id: string;
    items: CartItem[];
    total: number;
    date: string;
    cashierId?: string;
    paymentMethod: 'cash' | 'card';
}
