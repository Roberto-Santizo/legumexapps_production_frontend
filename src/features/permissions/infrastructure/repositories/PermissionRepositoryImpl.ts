import type { Permission, PermissionDatasource, PermissionRepository } from "@/features/permissions/permissions";

export class PermissionRepositoryImpl implements PermissionRepository {
    constructor(private datasource: PermissionDatasource) { }

    getPermissions(): Promise<Permission[]> {
        return this.datasource.getPermissions();
    }
}
