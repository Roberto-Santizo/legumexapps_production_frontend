import { defaultDashboardFilters } from "./defaultDashboardFilters";
import { DashboardFiltersSchema } from "./dashboardFilterSchema";
import { useUrlFilters } from "@/features/shared/hooks/useUrlFilters";

export function useDashboardFilters() {
    return useUrlFilters({
        schema: DashboardFiltersSchema,
        defaults: defaultDashboardFilters
    });
}
