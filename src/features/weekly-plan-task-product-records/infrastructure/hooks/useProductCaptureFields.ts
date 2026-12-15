import { toPerformanceRecordColumns, useLineCaptureFields } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { DEFAULT_PRODUCT_RECORD_COLUMNS, hasRawMaterialField, toProductItemFields } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export function useProductCaptureFields(lineCode: string, enabled = true) {
    const capture = useLineCaptureFields(lineCode, 'product', enabled);
    const itemFields = toProductItemFields(capture.fields);

    return {
        ...capture,
        fields: itemFields,
        inputFields: itemFields.filter(field => !field.is_calculated),
        calculatedFields: itemFields.filter(field => field.is_calculated),
        hasRawMaterialField: hasRawMaterialField(itemFields),
        columns: toPerformanceRecordColumns(itemFields, DEFAULT_PRODUCT_RECORD_COLUMNS)
    };
}
