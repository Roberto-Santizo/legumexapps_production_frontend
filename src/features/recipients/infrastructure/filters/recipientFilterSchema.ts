import { z } from "zod";

export const RecipientFiltersSchema = z.object({
    name: z.string()
});

export type RecipientFilters = z.infer<typeof RecipientFiltersSchema>;
