import { type PaginatedPermissions, type Permission, type PermissionForm, type PermissionRepository } from "@/features/permissions/permissions";
import { PermissionDatasourceImpl, PermissionRepositoryImpl } from "@/features/permissions/infrastructure/infrastructure";
import api from "@/config/http/axios";

export class PermissionProvider {
    constructor(private repository: PermissionRepository) { }

    createPermission(payload: PermissionForm): Promise<string> {
        return this.repository.createPermission(payload);
    }

    getPermissions(limit: string, page: string): Promise<PaginatedPermissions> {
        return this.repository.getPermissions(limit, page);
    }

    getAllPermissions(): Promise<Permission[]> {
        return this.repository.getAllPermissions();
    }

    getPermissionById(id: string): Promise<Permission> {
        return this.repository.getPermissionById(id);
    }

    updatePermissionById(id: string, payload: PermissionForm): Promise<string> {
        return this.repository.updatePermissionById(id, payload);
    }

    deletePermissionById(id: string): Promise<string> {
        return this.repository.deletePermissionById(id);
    }
}

const datasource = new PermissionDatasourceImpl(api);
const repository = new PermissionRepositoryImpl(datasource);
export const permissionProvider = new PermissionProvider(repository);
