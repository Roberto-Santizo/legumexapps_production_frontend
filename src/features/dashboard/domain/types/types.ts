import { DashboardClientSchema, DashboardClientSkuSchema, DashboardDailyTrendDaySchema, DashboardLineSchema, DashboardOpenTimeoutSchema, DashboardProductionTotalsSchema, DashboardStatusCountSchema, DashboardSummarySchema, DashboardTimeoutLineSchema, DashboardTimeoutReasonSchema, DashboardTimeoutsSchema, DashboardTotalsSchema } from "@/features/dashboard/dashboard";
import type { z } from "zod";

export type DashboardProductionTotals = z.infer<typeof DashboardProductionTotalsSchema>;
export type DashboardTotals = z.infer<typeof DashboardTotalsSchema>;
export type DashboardStatusCount = z.infer<typeof DashboardStatusCountSchema>;
export type DashboardSummary = z.infer<typeof DashboardSummarySchema>;
export type DashboardLine = z.infer<typeof DashboardLineSchema>;
export type DashboardTimeoutReason = z.infer<typeof DashboardTimeoutReasonSchema>;
export type DashboardTimeoutLine = z.infer<typeof DashboardTimeoutLineSchema>;
export type DashboardOpenTimeout = z.infer<typeof DashboardOpenTimeoutSchema>;
export type DashboardTimeouts = z.infer<typeof DashboardTimeoutsSchema>;
export type DashboardDailyTrendDay = z.infer<typeof DashboardDailyTrendDaySchema>;
export type DashboardClientSku = z.infer<typeof DashboardClientSkuSchema>;
export type DashboardClient = z.infer<typeof DashboardClientSchema>;

export type DashboardRange = {
    startDate: string;
    endDate: string;
};

export type DashboardRangePreset = {
    key: string;
    label: string;
    range: DashboardRange;
};
