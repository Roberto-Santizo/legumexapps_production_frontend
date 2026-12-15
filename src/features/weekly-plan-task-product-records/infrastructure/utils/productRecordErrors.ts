import type { PerformanceRecordFormErrors, PerformanceRecordValues } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { estimateProductNetWeight, exceedsWeight, GROSS_WEIGHT_FIELD_KEY, numericRecordValue, productNetWeightInputOf, RAW_MATERIAL_FIELD_KEY, RECIPIENT_FIELD_KEY, RECIPIENT_QTY_FIELD_KEY, type ProductRecordRuleContext } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export const RAW_MATERIAL_REQUIRED_MESSAGE = 'La materia prima es obligatoria';

export const RECIPIENT_PAIR_MESSAGE = 'El recipiente y la cantidad de recipientes deben enviarse juntos';

export const TARE_OVER_GROSS_MESSAGE = 'La tara de los recipientes no puede superar el peso bruto';

export const NET_OVER_APPLIED_MESSAGE = 'El peso neto de los productos no puede superar la MP aplicada';

const PRODUCT_RULE_ERROR_FIELDS: [string, string][] = [
    [RECIPIENT_PAIR_MESSAGE, RECIPIENT_QTY_FIELD_KEY],
    [TARE_OVER_GROSS_MESSAGE, RECIPIENT_QTY_FIELD_KEY],
    [NET_OVER_APPLIED_MESSAGE, GROSS_WEIGHT_FIELD_KEY],
];

export const getProductRuleErrorField = (message: string): string | null =>
    PRODUCT_RULE_ERROR_FIELDS.find(([prefix]) => message.startsWith(prefix))?.[1] ?? null;

export const isProductTaskNotInProgressError = (message: string) => message.startsWith('Solo se pueden registrar productos');

export const isLineWithoutRawMaterialError = (message: string) => message.startsWith('La línea no tiene configurada la materia prima');

function recipientPairErrors(values: PerformanceRecordValues): Record<string, string> {
    const hasRecipient = numericRecordValue(values, RECIPIENT_FIELD_KEY) !== null;
    const hasQuantity = numericRecordValue(values, RECIPIENT_QTY_FIELD_KEY) !== null;

    if (hasRecipient === hasQuantity) return {};

    return { [hasRecipient ? RECIPIENT_QTY_FIELD_KEY : RECIPIENT_FIELD_KEY]: RECIPIENT_PAIR_MESSAGE };
}

export function validateProductRecordRules(values: PerformanceRecordValues, { recipients, grn, hasNetWeightField }: ProductRecordRuleContext): PerformanceRecordFormErrors | null {
    const byField: Record<string, string> = recipientPairErrors(values);
    const estimate = estimateProductNetWeight(productNetWeightInputOf(values, recipients));

    if (RAW_MATERIAL_FIELD_KEY in values && values[RAW_MATERIAL_FIELD_KEY] === null) {
        byField[RAW_MATERIAL_FIELD_KEY] = RAW_MATERIAL_REQUIRED_MESSAGE;
    }

    if (estimate && exceedsWeight(estimate.tare, estimate.grossWeight)) {
        byField[RECIPIENT_QTY_FIELD_KEY] ??= TARE_OVER_GROSS_MESSAGE;
    }

    if (estimate && hasNetWeightField && grn && grn.appliedRawLbs !== null && exceedsWeight(grn.usedLbs + estimate.netWeight, grn.appliedRawLbs)) {
        byField[GROSS_WEIGHT_FIELD_KEY] = NET_OVER_APPLIED_MESSAGE;
    }

    return Object.keys(byField).length > 0 ? { byField, general: [] } : null;
}
