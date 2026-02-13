import { readJSON, writeJSON } from './storage';
import { User } from '@/types';
import { User } from '@/types';

const USERS_FILE = 'users.json';

// Simple in-memory cache to avoid disk I/O on every request if needed, 
// but for simplicity we'll just read/write from file.

export async function getUsers(): Promise<User[]> {
    const users = await readJSON<User>(USERS_FILE);
    if (users.length === 0) {
        // Auto-seed for demo/serverless environments where persistence is ephemeral
        const admin: User = {
            id: 'admin-id',
            name: 'Admin User',
            email: 'admin@pos.com',
            passwordHash: 'admin123',
            role: 'admin',
            createdAt: new Date().toISOString()
        };
        users.push(admin);
        // We try to write it back, but even if we don't, we return it so login works this time
        try {
            await writeJSON(USERS_FILE, users);
        } catch (e) {
            console.error('Failed to seed admin to storage', e);
        }
    }
    return users;
}

export async function getUser(email: string): Promise<User | undefined> {
    const users = await getUsers();
    return users.find((user) => user.email === email);
}

export async function createUser(user: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    const users = await getUsers();
    const newUser: User = {
        ...user,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    await writeJSON(USERS_FILE, users);
    return newUser;
}

// Seed admin if none exists
export async function seedAdmin() {
    const users = await getUsers();
    if (users.length === 0) {
        await createUser({
            name: 'Admin User',
            email: 'admin@pos.com',
            passwordHash: 'admin123', // In real app, hash this!
            role: 'admin',
        });
        console.log('Seeded admin user');
    }
}
