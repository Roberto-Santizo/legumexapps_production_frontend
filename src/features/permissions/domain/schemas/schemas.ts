import { ApiPaginatedResponseSchema } from "@/features/shared/shared";
import { z } from "zod";

export const PermissionSchema = z.object({
    id: z.number(),
    name: z.string()
});

export const PermissionsSchema = z.array(PermissionSchema);

export const PaginatedPermissionsSchema = ApiPaginatedResponseSchema.extend({
    data: z.array(PermissionSchema)
});
