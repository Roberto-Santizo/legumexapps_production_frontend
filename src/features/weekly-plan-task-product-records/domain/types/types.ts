import { WeeklyPlanTaskProductRecordSchema } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import type { PerformanceRecordValues } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import type { z } from "zod";

export type WeeklyPlanTaskProductRecord = z.infer<typeof WeeklyPlanTaskProductRecordSchema>;

export type WeeklyPlanTaskProductRecordForm = {
    values: PerformanceRecordValues;
}

export type WeeklyPlanTaskProductRecordCreateForm = WeeklyPlanTaskProductRecordForm & {
    weekly_plan_task_grn_record_id: number;
}

export type ProductRecordsTotals = {
    trimmed_lbs: number;
    rejected_lbs: number;
    packed_lbs: number;
}

export type WeeklyPlanTaskProductRecordsSummary = {
    count: number;
    totals: ProductRecordsTotals;
}

export type ProductRecordEstimateValues = {
    recovery_pct: number | null;
    rejection_pct: number | null;
}

export type ProductRecordEstimateInput = {
    appliedRawLbs: number | null;
    trimmedLbs: number | null;
    rejectedLbs: number | null;
}

export type ProductRecordRuleContext = {
    appliedRawLbs: number;
    usedLbs: number;
}
