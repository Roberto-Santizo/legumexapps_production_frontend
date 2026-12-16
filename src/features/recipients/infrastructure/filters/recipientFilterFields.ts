import type { FilterField } from "@/features/shared/shared";
import type { RecipientFilters } from "./recipientFilterSchema";

export const recipientFilterFields: FilterField<RecipientFilters>[] = [
    { name: 'name', label: 'Nombre', type: 'text', placeholder: 'Nombre del recipiente' }
];
