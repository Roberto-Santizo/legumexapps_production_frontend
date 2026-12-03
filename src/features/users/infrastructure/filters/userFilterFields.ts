import type { FilterField } from "@/features/shared/shared";
import type { UserFilters } from "./userFilterSchema";

export const userFilterFields: FilterField<UserFilters>[] = [
    { name: 'username', label: 'Usuario', type: 'text', placeholder: 'Nombre de usuario' }
];
