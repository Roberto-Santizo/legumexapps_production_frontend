import { type UserPermission, type UserPermissionForm, type UserPermissionRepository } from "@/features/user-permissions/user-permissions";
import { UserPermissionDatasourceImpl, UserPermissionRepositoryImpl } from "@/features/user-permissions/infrastructure/infrastructure";
import api from "@/config/http/axios";

export class UserPermissionProvider {
    constructor(private repository: UserPermissionRepository) { }

    getUserPermissionsByUsername(username: string): Promise<UserPermission[]> {
        return this.repository.getUserPermissionsByUsername(username);
    }

    createUserPermission(payload: UserPermissionForm): Promise<string> {
        return this.repository.createUserPermission(payload);
    }

    deleteUserPermissionById(id: string): Promise<string> {
        return this.repository.deleteUserPermissionById(id);
    }
}

const datasource = new UserPermissionDatasourceImpl(api);
const repository = new UserPermissionRepositoryImpl(datasource);
export const userPermissionProvider = new UserPermissionProvider(repository);
