import { useSelector } from 'react-redux';
import type { RootState } from '@/config/config';
import type { AccessRule, PermissionRequirement } from '@/features/shared/domain/types/types';
import { can, canAccess } from '@/features/shared/infrastructure/utils/permissions';
import { isAdminRole } from '@/features/users/infrastructure/utils/userRoles';

export function usePermissions() {
    const user = useSelector((state: RootState) => state.auth.user);

    return {
        permissions: user?.permissions ?? [],
        isAdmin: user ? isAdminRole(user.role) : false,
        hasPermission: (required: PermissionRequirement) => can(user, required),
        canAccess: (rule: AccessRule) => canAccess(user, rule),
    };
}
