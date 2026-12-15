import type { Recipient, RecipientForm, PaginatedRecipients, RecipientFilters } from "@/features/recipients/recipients";

export abstract class RecipientDatasource {
    abstract createRecipient(payload: RecipientForm): Promise<string>;
    abstract getRecipients(limit: string, page: string, filters?: RecipientFilters): Promise<PaginatedRecipients>;
    abstract getRecipientById(id: string): Promise<Recipient>;
    abstract updateRecipientById(id: string, payload: RecipientForm): Promise<string>;
    abstract deleteRecipientById(id: string): Promise<string>;
}
