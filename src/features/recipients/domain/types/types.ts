import { RecipientSchema, PaginatedRecipientsSchema } from "@/features/recipients/recipients";
import type { z } from "zod";

export type PaginatedRecipients = z.infer<typeof PaginatedRecipientsSchema>;
export type Recipient = z.infer<typeof RecipientSchema>;

export type RecipientForm = {
    name: string;
    weight: number;
}
