import type { UserPermission, UserPermissionDatasource, UserPermissionForm, UserPermissionRepository } from "@/features/user-permissions/user-permissions";

export class UserPermissionRepositoryImpl implements UserPermissionRepository {
    constructor(private datasource: UserPermissionDatasource) { }

    getUserPermissionsByUsername(username: string): Promise<UserPermission[]> {
        return this.datasource.getUserPermissionsByUsername(username);
    }

    createUserPermission(payload: UserPermissionForm): Promise<string> {
        return this.datasource.createUserPermission(payload);
    }

    deleteUserPermissionById(id: string): Promise<string> {
        return this.datasource.deleteUserPermissionById(id);
    }
}
