import type { DashboardFilters } from "./dashboardFilterSchema";
import { getTodayRange } from "@/features/dashboard/infrastructure/utils/rangeUtils";

export const defaultDashboardFilters: DashboardFilters = getTodayRange();
