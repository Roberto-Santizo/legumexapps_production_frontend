import { type Permission, type PermissionRepository } from "@/features/permissions/permissions";
import { PermissionDatasourceImpl, PermissionRepositoryImpl } from "@/features/permissions/infrastructure/infrastructure";
import api from "@/config/http/axios";

export class PermissionProvider {
    constructor(private repository: PermissionRepository) { }

    getPermissions(): Promise<Permission[]> {
        return this.repository.getPermissions();
    }
}

const datasource = new PermissionDatasourceImpl(api);
const repository = new PermissionRepositoryImpl(datasource);
export const permissionProvider = new PermissionProvider(repository);
