import { defaultUserFilters } from "./defaultUserFilters";
import { UserFiltersSchema } from "./userFilterSchema";
import { useUrlFilters } from "@/features/shared/hooks/useUrlFilters";

export function useUserFilters() {
    return useUrlFilters({
        schema: UserFiltersSchema,
        defaults: defaultUserFilters
    });
}
