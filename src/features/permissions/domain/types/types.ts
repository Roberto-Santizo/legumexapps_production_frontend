import { PermissionSchema, PaginatedPermissionsSchema } from "@/features/permissions/permissions";
import type { z } from "zod";

export type Permission = z.infer<typeof PermissionSchema>;
export type PaginatedPermissions = z.infer<typeof PaginatedPermissionsSchema>;

export type PermissionForm = {
    name: string;
}
