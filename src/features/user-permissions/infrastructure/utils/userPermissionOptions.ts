import type { Option } from "@/features/shared/shared";
import type { Permission } from "@/features/permissions/permissions";
import type { UserPermission } from "@/features/user-permissions/user-permissions";

export const getAvailablePermissionOptions = (permissions: Permission[], userPermissions: UserPermission[]): Option[] => {
    const assigned = new Set(userPermissions.map(item => item.permission_id));

    return permissions
        .filter(permission => !assigned.has(permission.id))
        .map(permission => ({ value: permission.id, label: permission.name }))
        .sort((a, b) => a.label.localeCompare(b.label));
}

export const sortUserPermissions = (userPermissions: UserPermission[]): UserPermission[] =>
    [...userPermissions].sort((a, b) => a.permission.localeCompare(b.permission));

export const getPermissionCoverageLabel = (assigned: number, total: number): string =>
    `${assigned} de ${total} ${total === 1 ? 'permiso asignado' : 'permisos asignados'}`;
