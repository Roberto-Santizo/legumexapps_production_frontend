import type { Option } from "@/features/shared/shared";

export const ADMIN_ROLE = 'admin';

export const USER_ROLE_LABELS: Record<string, string> = {
    admin: 'Administrador',
    user: 'Usuario'
};

export const userRoleOptions: Option[] = [
    { value: 'admin', label: 'Administrador · todos los permisos' },
    { value: 'user', label: 'Usuario · permisos asignados' }
];

export const getUserRoleLabel = (role: string): string => USER_ROLE_LABELS[role] ?? role;

export const isAdminRole = (role: string): boolean => role === ADMIN_ROLE;
