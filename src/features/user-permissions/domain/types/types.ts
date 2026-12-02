import { UserPermissionSchema } from "@/features/user-permissions/user-permissions";
import type { z } from "zod";

export type UserPermission = z.infer<typeof UserPermissionSchema>;

export type UserPermissionForm = {
    user_id: number;
    permission_id: number;
}
