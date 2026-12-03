import { ApiPaginatedResponseSchema } from "@/features/shared/domain/schemas/schemas";
import { z } from "zod";

export const UserSchema = z.object({
    id: z.number(),
    name: z.string(),
    username: z.string(),
    role: z.string()
});

export const PaginatedUsersSchema = ApiPaginatedResponseSchema.extend({
    data: z.array(UserSchema)
});
