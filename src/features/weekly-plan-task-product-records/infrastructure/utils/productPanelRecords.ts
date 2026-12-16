import type { WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import type { WeeklyPlanTaskProductRecord } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export type ProductPanelRecord = WeeklyPlanTaskProductRecord & {
    recorded_at: string | null;
}

export const toProductPanelRecords = (grnRecords: WeeklyPlanTaskGrnRecord[]): ProductPanelRecord[] =>
    grnRecords.flatMap(grnRecord => grnRecord.products.map(product => ({ ...product, recorded_at: grnRecord.start_time })));
