import type { RecipientDatasource, Recipient, RecipientForm, RecipientRepository, PaginatedRecipients, RecipientFilters } from "@/features/recipients/recipients";

export class RecipientRepositoryImpl implements RecipientRepository {
    constructor(private datasource: RecipientDatasource) { }

    createRecipient(payload: RecipientForm): Promise<string> {
        return this.datasource.createRecipient(payload);
    }

    getRecipients(limit: string, page: string, filters?: RecipientFilters): Promise<PaginatedRecipients> {
        return this.datasource.getRecipients(limit, page, filters);
    }

    getRecipientById(id: string): Promise<Recipient> {
        return this.datasource.getRecipientById(id);
    }

    updateRecipientById(id: string, payload: RecipientForm): Promise<string> {
        return this.datasource.updateRecipientById(id, payload);
    }

    deleteRecipientById(id: string): Promise<string> {
        return this.datasource.deleteRecipientById(id);
    }
}
