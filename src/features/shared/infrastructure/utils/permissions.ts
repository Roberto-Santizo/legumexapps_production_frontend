import type { AccessRule, Permission, PermissionRequirement } from "@/features/shared/domain/types/types";
import { isAdminRole } from "@/features/users/infrastructure/utils/userRoles";

type PermissionSubject = {
    role: string;
    permissions: string[];
} | null | undefined;

export const toPermissionList = (required: PermissionRequirement): Permission[] =>
    Array.isArray(required) ? required : [required];

export function can(user: PermissionSubject, required: PermissionRequirement): boolean {
    if (!user) return false;
    if (isAdminRole(user.role)) return true;

    return toPermissionList(required).some(permission => user.permissions.includes(permission));
}

export function canAccess(user: PermissionSubject, rule: AccessRule): boolean {
    if (!user) return false;
    if (rule.adminOnly) return isAdminRole(user.role);
    if (!rule.permission) return true;

    return can(user, rule.permission);
}
