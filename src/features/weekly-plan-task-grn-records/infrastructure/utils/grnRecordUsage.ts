import type { WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export const usedLbsOfGrn = (grn: WeeklyPlanTaskGrnRecord): number =>
    grn.products.reduce((total, product) => total + (product.trimmed_lbs ?? 0) + (product.rejected_lbs ?? 0), 0);

export const availableLbsOfGrn = (grn: WeeklyPlanTaskGrnRecord): number =>
    Math.max(grn.applied_raw_lbs - usedLbsOfGrn(grn), 0);

export const usedPercentOfGrn = (grn: WeeklyPlanTaskGrnRecord): number =>
    grn.applied_raw_lbs > 0 ? Math.min((usedLbsOfGrn(grn) / grn.applied_raw_lbs) * 100, 100) : 0;

export const usedRawMaterialIds = (grn: WeeklyPlanTaskGrnRecord): number[] =>
    grn.products.map(product => product.raw_material_id);
