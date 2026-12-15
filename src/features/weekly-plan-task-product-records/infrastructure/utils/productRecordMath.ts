import type { PerformanceRecordValues } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import type { Recipient } from "@/features/recipients/recipients";
import { GROSS_WEIGHT_FIELD_KEY, RECIPIENT_FIELD_KEY, RECIPIENT_QTY_FIELD_KEY, recipientWeightOf, type ProductNetWeightEstimate, type ProductNetWeightInput, type ProductRecordsTotals, type WeeklyPlanTaskProductRecord, type WeeklyPlanTaskProductRecordsSummary } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type SummableProductKey = keyof ProductRecordsTotals;

const WEIGHT_TOLERANCE = 0.0001;

const sumProductRecords = (records: WeeklyPlanTaskProductRecord[], key: SummableProductKey): number =>
    records.reduce((total, record) => total + (record[key] ?? 0), 0);

export const exceedsWeight = (value: number, limit: number): boolean => value - limit > WEIGHT_TOLERANCE;

export function summarizeProductRecords(records: WeeklyPlanTaskProductRecord[]): WeeklyPlanTaskProductRecordsSummary {
    return {
        count: records.length,
        totals: {
            gross_weight: sumProductRecords(records, 'gross_weight'),
            net_weight: sumProductRecords(records, 'net_weight')
        }
    };
}

export const getProductTotalValue = (totals: ProductRecordsTotals, key: string): number | undefined =>
    key in totals ? totals[key as SummableProductKey] : undefined;

export const numericRecordValue = (values: PerformanceRecordValues, key: string): number | null => {
    const value = values[key];
    return typeof value === 'number' ? value : null;
};

export const toProductNetWeightInput = (grossWeight: number | null, recipientId: number | null, recipientQty: number | null, recipients: Recipient[]): ProductNetWeightInput => ({
    grossWeight,
    recipientId,
    recipientQty,
    recipientWeight: recipientWeightOf(recipients, recipientId)
});

export const productNetWeightInputOf = (values: PerformanceRecordValues, recipients: Recipient[]): ProductNetWeightInput =>
    toProductNetWeightInput(
        numericRecordValue(values, GROSS_WEIGHT_FIELD_KEY),
        numericRecordValue(values, RECIPIENT_FIELD_KEY),
        numericRecordValue(values, RECIPIENT_QTY_FIELD_KEY),
        recipients
    );

const isMissingRecipientWeight = ({ recipientId, recipientWeight }: ProductNetWeightInput): boolean =>
    recipientId !== null && recipientWeight === null;

export function estimateProductNetWeight(input: ProductNetWeightInput): ProductNetWeightEstimate | null {
    if (input.grossWeight === null || isMissingRecipientWeight(input)) return null;

    const tare = input.recipientQty !== null && input.recipientWeight !== null ? input.recipientQty * input.recipientWeight : 0;

    return { ...input, grossWeight: input.grossWeight, tare, netWeight: input.grossWeight - tare };
}

export function getNetWeightPreviewHint(input: ProductNetWeightInput): string {
    if (input.grossWeight === null) return 'Ingresa el peso bruto para calcular el peso neto.';
    if (isMissingRecipientWeight(input)) return 'No se encontró el peso del recipiente; el sistema calculará la tara al guardar.';
    return 'Calculado con el peso actual del recipiente. El sistema confirma el peso neto al guardar.';
}
