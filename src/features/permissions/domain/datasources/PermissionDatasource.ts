import type { Permission } from "@/features/permissions/permissions";

export abstract class PermissionDatasource {
    abstract getPermissions(): Promise<Permission[]>;
}
