import { z } from "zod";

export const UserPermissionSchema = z.object({
    id: z.number(),
    user_id: z.number(),
    permission_id: z.number(),
    permission: z.string()
});

export const UserPermissionsSchema = z.array(UserPermissionSchema);
