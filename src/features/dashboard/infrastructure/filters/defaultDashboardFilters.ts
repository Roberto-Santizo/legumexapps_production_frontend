import type { DashboardFilters } from "./dashboardFilterSchema";
import { CURRENT_WEEK_VALUE } from "@/features/dashboard/infrastructure/utils/weekUtils";

export const defaultDashboardFilters: DashboardFilters = {
    weeklyPlanId: CURRENT_WEEK_VALUE
};
