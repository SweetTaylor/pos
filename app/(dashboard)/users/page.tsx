import { getUsers } from '@/services/users';
import UserManagement from './user-management';

export default async function UsersPage() {
    const users = await getUsers();

    return <UserManagement initialUsers={users} />;
}
