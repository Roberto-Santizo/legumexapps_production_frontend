import type { UserPermission, UserPermissionForm } from "@/features/user-permissions/user-permissions";

export abstract class UserPermissionDatasource {
    abstract getUserPermissionsByUsername(username: string): Promise<UserPermission[]>;
    abstract createUserPermission(payload: UserPermissionForm): Promise<string>;
    abstract deleteUserPermissionById(id: string): Promise<string>;
}
