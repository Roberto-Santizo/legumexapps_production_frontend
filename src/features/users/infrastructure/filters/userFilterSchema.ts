import { z } from "zod";

export const UserFiltersSchema = z.object({
    username: z.string()
});

export type UserFilters = z.infer<typeof UserFiltersSchema>;
