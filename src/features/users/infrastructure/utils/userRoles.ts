import type { Option } from "@/features/shared/shared";

export const USER_ROLE_LABELS: Record<string, string> = {
    admin: 'Administrador',
    user: 'Usuario'
};

export const userRoleOptions: Option[] = Object.entries(USER_ROLE_LABELS).map(([value, label]) => ({ value, label }));

export const getUserRoleLabel = (role: string): string => USER_ROLE_LABELS[role] ?? role;

export const isAdminRole = (role: string): boolean => role === 'admin';
