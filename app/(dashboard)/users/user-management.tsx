'use client'

import { useState } from 'react';
import { User } from '@/types';
import { addUser, deleteUser } from '@/actions/users';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, UserPlus, Shield, User as UserIcon } from 'lucide-react';

export default function UserManagement({ initialUsers }: { initialUsers: User[] }) {
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [isAdding, setIsAdding] = useState(false);

    // In a real app with server actions and revalidatePath, 
    // the page would refresh. But for instant feedback we might want to update local state too
    // or just rely on router refresh. Next.js 15 handles this well.
    // We'll trust the framework refresh for now, but to be sure we can wrap in transition.

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">User Management</h2>
                <Button onClick={() => setIsAdding(!isAdding)}>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Add User
                </Button>
            </div>

            {isAdding && (
                <Card className="border-secondary bg-secondary/50">
                    <CardHeader>
                        <CardTitle>Add New User</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form action={async (formData) => {
                            await addUser(formData);
                            setIsAdding(false);
                            // allow auto refresh
                        }} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Input name="name" placeholder="Full Name" required />
                                <Input name="email" type="email" placeholder="Email" required />
                                <Input name="password" type="password" placeholder="Password" required />
                                <select name="role" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" required>
                                    <option value="cashier">Cashier</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                                <Button type="submit">Create User</Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {initialUsers.map((user) => (
                    <Card key={user.id} className="overflow-hidden">
                        <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${user.role === 'admin' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                                        {user.role === 'admin' ? <Shield className="h-5 w-5" /> : <UserIcon className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">{user.name}</h3>
                                        <p className="text-sm text-muted-foreground">{user.email}</p>
                                    </div>
                                </div>
                                <form action={async () => {
                                    if (confirm('Are you sure you want to delete this user?')) {
                                        await deleteUser(user.email);
                                    }
                                }}>
                                    <Button size="icon" variant="ghost" className="text-muted-foreground hover:text-destructive">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </form>
                            </div>
                            <div className="mt-4 flex items-center gap-2">
                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border ${user.role === 'admin' ? 'bg-primary text-primary-foreground border-transparent' : 'bg-secondary text-secondary-foreground border-transparent'}`}>
                                    {user.role.toUpperCase()}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    Joined {new Date(user.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {initialUsers.length === 0 && (
                    <div className="col-span-full py-12 text-center text-muted-foreground">
                        No users found.
                    </div>
                )}
            </div>
        </div>
    );
}
