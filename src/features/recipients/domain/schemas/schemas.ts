import { ApiPaginatedResponseSchema } from "@/features/shared/shared";
import { z } from "zod";

export const RecipientSchema = z.object({
    id: z.number(),
    name: z.string(),
    weight: z.number(),
    createdBy: z.string().nullable(),
    createdAt: z.string().nullable()
});

export const PaginatedRecipientsSchema = ApiPaginatedResponseSchema.extend({
    data: z.array(RecipientSchema)
});
