import type { PaginatedPermissions, Permission, PermissionForm } from "@/features/permissions/permissions";

export abstract class PermissionDatasource {
    abstract createPermission(payload: PermissionForm): Promise<string>;
    abstract getPermissions(limit: string, page: string): Promise<PaginatedPermissions>;
    abstract getAllPermissions(): Promise<Permission[]>;
    abstract getPermissionById(id: string): Promise<Permission>;
    abstract updatePermissionById(id: string, payload: PermissionForm): Promise<string>;
    abstract deletePermissionById(id: string): Promise<string>;
}
