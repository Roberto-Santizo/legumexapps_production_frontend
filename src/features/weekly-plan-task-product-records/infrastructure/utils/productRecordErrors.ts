import type { PerformanceRecordFormErrors, PerformanceRecordValues } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { RAW_MATERIAL_FIELD_KEY, type ProductRecordRuleContext } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export const TRIMMED_OVER_APPLIED_MESSAGE = 'Las libras recortadas y el rechazo de los productos no pueden superar la MP aplicada';

export const PACKED_OVER_TRIMMED_MESSAGE = 'Lo empacado no puede superar las libras recortadas';

export const DUPLICATED_RAW_MATERIAL_MESSAGE = 'La materia prima ya está registrada en este GRN';

export const RAW_MATERIAL_REQUIRED_MESSAGE = 'La materia prima es obligatoria';

const PRODUCT_RULE_ERROR_FIELDS: [string, string][] = [
    [TRIMMED_OVER_APPLIED_MESSAGE, 'trimmed_lbs'],
    [PACKED_OVER_TRIMMED_MESSAGE, 'packed_lbs'],
    [DUPLICATED_RAW_MATERIAL_MESSAGE, RAW_MATERIAL_FIELD_KEY],
];

export const getProductRuleErrorField = (message: string): string | null =>
    PRODUCT_RULE_ERROR_FIELDS.find(([prefix]) => message.startsWith(prefix))?.[1] ?? null;

export const isProductTaskNotInProgressError = (message: string) => message.startsWith('Solo se pueden registrar productos');

export const isLineWithoutRawMaterialError = (message: string) => message.startsWith('La línea no tiene configurada la materia prima');

const numericValue = (values: PerformanceRecordValues, key: string): number | null => {
    const value = values[key];
    return typeof value === 'number' ? value : null;
};

export function validateProductRecordRules(values: PerformanceRecordValues, context?: ProductRecordRuleContext): PerformanceRecordFormErrors | null {
    const trimmedLbs = numericValue(values, 'trimmed_lbs');
    const rejectedLbs = numericValue(values, 'rejected_lbs');
    const packedLbs = numericValue(values, 'packed_lbs');
    const byField: Record<string, string> = {};

    if (context && values[RAW_MATERIAL_FIELD_KEY] === null) {
        byField[RAW_MATERIAL_FIELD_KEY] = RAW_MATERIAL_REQUIRED_MESSAGE;
    }

    if (context && (trimmedLbs !== null || rejectedLbs !== null) && context.usedLbs + (trimmedLbs ?? 0) + (rejectedLbs ?? 0) > context.appliedRawLbs) {
        byField[trimmedLbs !== null ? 'trimmed_lbs' : 'rejected_lbs'] = TRIMMED_OVER_APPLIED_MESSAGE;
    }

    if (packedLbs !== null && trimmedLbs !== null && packedLbs > trimmedLbs) {
        byField.packed_lbs = PACKED_OVER_TRIMMED_MESSAGE;
    }

    return Object.keys(byField).length > 0 ? { byField, general: [] } : null;
}
