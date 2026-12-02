import type { Permission } from "@/features/permissions/permissions";

export abstract class PermissionRepository {
    abstract getPermissions(): Promise<Permission[]>;
}
