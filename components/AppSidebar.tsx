import Link from 'next/link';
import { LayoutDashboard, Users, ShoppingCart, Package, LogOut, FileText } from 'lucide-react';
import { logout } from '@/actions/auth';
import { Button } from './ui/button';

export function AppSidebar() {
    return (
        <div className="flex h-screen w-64 flex-col border-r bg-card text-card-foreground">
            <div className="flex h-14 items-center border-b px-6 font-bold text-lg text-primary">
                Shop
            </div>
            <nav className="flex-1 space-y-1 p-4">
                <Link href="/" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                </Link>
                <Link href="/pos" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                    <ShoppingCart className="h-4 w-4" />
                    POS
                </Link>
                <Link href="/products" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                    <Package className="h-4 w-4" />
                    Products
                </Link>
                <Link href="/users" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                    <Users className="h-4 w-4" />
                    Users
                </Link>
                <Link href="/sales" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                    <FileText className="h-4 w-4" />
                    Sales History
                </Link>
            </nav>
            <div className="border-t p-4">
                <form action={logout}>
                    <Button variant="ghost" className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </Button>
                </form>
            </div>
        </div>
    );
}
