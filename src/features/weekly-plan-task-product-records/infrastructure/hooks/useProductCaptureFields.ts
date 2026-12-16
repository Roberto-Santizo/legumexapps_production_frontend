import { toPerformanceRecordColumns, useLineCaptureFields } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { DEFAULT_PRODUCT_RECORD_COLUMNS, hasProductField, NET_WEIGHT_FIELD_KEY, RAW_MATERIAL_FIELD_KEY, toProductItemFields } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export function useProductCaptureFields(lineCode: string, enabled = true) {
    const capture = useLineCaptureFields(lineCode, 'product', enabled);
    const itemFields = toProductItemFields(capture.fields);

    return {
        ...capture,
        fields: itemFields,
        inputFields: itemFields.filter(field => !field.is_calculated),
        hasRawMaterialField: hasProductField(itemFields, RAW_MATERIAL_FIELD_KEY),
        hasNetWeightField: hasProductField(itemFields, NET_WEIGHT_FIELD_KEY),
        columns: toPerformanceRecordColumns(itemFields, DEFAULT_PRODUCT_RECORD_COLUMNS)
    };
}
