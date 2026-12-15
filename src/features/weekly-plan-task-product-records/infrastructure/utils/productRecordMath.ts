import type { ProductRecordEstimateInput, ProductRecordEstimateValues, ProductRecordsTotals, WeeklyPlanTaskProductRecord, WeeklyPlanTaskProductRecordsSummary } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type SummableProductKey = keyof ProductRecordsTotals;

const sumProductRecords = (records: WeeklyPlanTaskProductRecord[], key: SummableProductKey): number =>
    records.reduce((total, record) => total + (record[key] ?? 0), 0);

const toPercent = (part: number, base: number): number | null => base > 0 ? (part / base) * 100 : null;

export function summarizeProductRecords(records: WeeklyPlanTaskProductRecord[]): WeeklyPlanTaskProductRecordsSummary {
    return {
        count: records.length,
        totals: {
            trimmed_lbs: sumProductRecords(records, 'trimmed_lbs'),
            rejected_lbs: sumProductRecords(records, 'rejected_lbs'),
            packed_lbs: sumProductRecords(records, 'packed_lbs')
        }
    };
}

export const getProductTotalValue = (totals: ProductRecordsTotals, key: string): number | null | undefined =>
    key in totals ? totals[key as keyof ProductRecordsTotals] : undefined;

export function estimateProductRecordValues({ appliedRawLbs, trimmedLbs, rejectedLbs }: ProductRecordEstimateInput): ProductRecordEstimateValues {
    return {
        recovery_pct: trimmedLbs !== null && appliedRawLbs !== null ? toPercent(trimmedLbs, appliedRawLbs) : null,
        rejection_pct: rejectedLbs !== null && appliedRawLbs !== null ? toPercent(rejectedLbs, appliedRawLbs) : null
    };
}

export const getProductEstimateValue = (estimate: ProductRecordEstimateValues, key: string): number | null =>
    key in estimate ? estimate[key as keyof ProductRecordEstimateValues] : null;
