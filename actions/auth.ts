'use server'

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getUser, seedAdmin } from '@/services/users';

// Initialize admin on first load if needed
seedAdmin().catch(console.error);

export async function login(currentState: any, formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email || !password) {
        return { error: 'Email and password are required' };
    }

    // Simulate delay for effect
    await new Promise(resolve => setTimeout(resolve, 500));

    const user = await getUser(email);

    if (!user || user.passwordHash !== password) { // Simple comparison for demo
        return { error: 'Invalid credentials' };
    }

    // Set session cookie
    const cookieStore = await cookies();
    cookieStore.set('session_user', JSON.stringify({ id: user.id, name: user.name, role: user.role }), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
    });

    redirect('/');
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete('session_user');
    redirect('/login');
}
