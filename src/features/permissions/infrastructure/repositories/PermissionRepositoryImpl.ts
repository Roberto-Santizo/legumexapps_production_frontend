import type { PaginatedPermissions, Permission, PermissionDatasource, PermissionForm, PermissionRepository } from "@/features/permissions/permissions";

export class PermissionRepositoryImpl implements PermissionRepository {
    constructor(private datasource: PermissionDatasource) { }

    createPermission(payload: PermissionForm): Promise<string> {
        return this.datasource.createPermission(payload);
    }

    getPermissions(limit: string, page: string): Promise<PaginatedPermissions> {
        return this.datasource.getPermissions(limit, page);
    }

    getAllPermissions(): Promise<Permission[]> {
        return this.datasource.getAllPermissions();
    }

    getPermissionById(id: string): Promise<Permission> {
        return this.datasource.getPermissionById(id);
    }

    updatePermissionById(id: string, payload: PermissionForm): Promise<string> {
        return this.datasource.updatePermissionById(id, payload);
    }

    deletePermissionById(id: string): Promise<string> {
        return this.datasource.deletePermissionById(id);
    }
}
