import { type Recipient, type RecipientForm, type RecipientRepository, type PaginatedRecipients, type RecipientFilters } from "@/features/recipients/recipients";
import { RecipientDatasourceImpl, RecipientRepositoryImpl } from "@/features/recipients/infrastructure/infrastructure";
import api from "@/config/http/axios";

export class RecipientProvider {
    constructor(private repository: RecipientRepository) {}

    createRecipient(payload: RecipientForm): Promise<string> {
        return this.repository.createRecipient(payload);
    }

    getRecipients(limit: string, page: string, filters?: RecipientFilters): Promise<PaginatedRecipients> {
        return this.repository.getRecipients(limit, page, filters);
    }

    getRecipientById(id: string): Promise<Recipient> {
        return this.repository.getRecipientById(id);
    }

    updateRecipientById(id: string, payload: RecipientForm): Promise<string> {
        return this.repository.updateRecipientById(id, payload);
    }

    deleteRecipientById(id: string): Promise<string> {
        return this.repository.deleteRecipientById(id);
    }
}

const datasource = new RecipientDatasourceImpl(api);
const repository = new RecipientRepositoryImpl(datasource);
export const recipientProvider = new RecipientProvider(repository);
