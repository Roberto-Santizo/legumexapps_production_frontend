import { useSelector } from 'react-redux';
import type { RootState } from '@/config/config';
import { isAdminRole } from '@/features/users/infrastructure/utils/userRoles';

export function usePermissions() {
    const user = useSelector((state: RootState) => state.auth.user)!;
    const permissions = user.permissions;
    const isAdmin = isAdminRole(user.role);

    const hasPermission = (perm: string) => isAdmin || user.permissions.includes(perm);

    return { permissions, isAdmin, hasPermission };
}
