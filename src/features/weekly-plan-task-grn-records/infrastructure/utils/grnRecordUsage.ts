import type { WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export const usedLbsOfGrn = (grn: WeeklyPlanTaskGrnRecord, excludedProductId?: number): number =>
    grn.products
        .filter(product => product.id !== excludedProductId)
        .reduce((total, product) => total + (product.net_weight ?? 0), 0);

export const availableLbsOfGrn = (grn: WeeklyPlanTaskGrnRecord): number | null =>
    grn.applied_raw_lbs === null ? null : Math.max(grn.applied_raw_lbs - usedLbsOfGrn(grn), 0);

export const usedPercentOfGrn = (grn: WeeklyPlanTaskGrnRecord): number =>
    grn.applied_raw_lbs ? Math.min((usedLbsOfGrn(grn) / grn.applied_raw_lbs) * 100, 100) : 0;
