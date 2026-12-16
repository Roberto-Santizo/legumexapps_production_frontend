import { defaultRecipientFilters } from "./defaultRecipientFilters";
import { RecipientFiltersSchema } from "./recipientFilterSchema";
import { useUrlFilters } from "@/features/shared/hooks/useUrlFilters";

export function useRecipientFilters() {
    return useUrlFilters({
        schema: RecipientFiltersSchema,
        defaults: defaultRecipientFilters
    });
}
