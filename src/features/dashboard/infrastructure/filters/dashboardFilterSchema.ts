import { z } from "zod";

export const DashboardFiltersSchema = z.object({
    startDate: z.string(),
    endDate: z.string()
});

export type DashboardFilters = z.infer<typeof DashboardFiltersSchema>;
