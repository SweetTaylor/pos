import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = process.env.VERCEL || process.env.NODE_ENV === 'production'
    ? '/tmp'
    : path.join(process.cwd(), 'data');

export async function readJSON<T>(filename: string): Promise<T[]> {
    const filePath = path.join(DATA_DIR, filename);
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(data) as T[];
    } catch (error: any) {
        if (error.code === 'ENOENT') {
            // Initialize file if it doesn't exist
            await fs.writeFile(filePath, '[]', 'utf-8');
            return [];
        }
        throw error;
    }
}

export async function writeJSON<T>(filename: string, data: T[]): Promise<void> {
    const filePath = path.join(DATA_DIR, filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}
