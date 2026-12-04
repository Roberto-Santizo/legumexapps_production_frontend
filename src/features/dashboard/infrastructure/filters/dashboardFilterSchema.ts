import { z } from "zod";

export const DashboardFiltersSchema = z.object({
    weeklyPlanId: z.string()
});

export type DashboardFilters = z.infer<typeof DashboardFiltersSchema>;
