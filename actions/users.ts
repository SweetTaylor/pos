'use server'

import { revalidatePath } from 'next/cache';
import { createUser, getUsers, User } from '@/services/users';
import { writeJSON } from '@/services/storage';

const USERS_FILE = 'users.json';

export async function addUser(formData: FormData) {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const role = formData.get('role') as 'admin' | 'cashier';

    if (!name || !email || !password || !role) {
        return { error: 'All fields are required' };
    }

    // Check if user exists
    const existingUsers = await getUsers();
    if (existingUsers.some(u => u.email === email)) {
        return { error: 'User with this email already exists' };
    }

    await createUser({
        name,
        email,
        passwordHash: password, // In real app, hash this
        role,
    });

    revalidatePath('/users');
    return { success: true };
}

export async function deleteUser(email: string) {
    const users = await getUsers();
    const newUsers = users.filter(u => u.email !== email);
    await writeJSON(USERS_FILE, newUsers);
    revalidatePath('/users');
}
