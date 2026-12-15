import type { PalletValue, PerformanceRecordColumn } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import type { WeeklyPlanTaskProductRecord } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export const RAW_MATERIAL_FIELD_KEY = 'raw_material_id';

export const GROSS_WEIGHT_FIELD_KEY = 'gross_weight';

export const RECIPIENT_FIELD_KEY = 'recipient_id';

export const RECIPIENT_QTY_FIELD_KEY = 'recipient_qty';

export const NET_WEIGHT_FIELD_KEY = 'net_weight';

export const PRODUCT_SYSTEM_KEYS = [
    'gross_weight', 'recipient_id', 'recipient_qty', 'net_weight',
] as const;

export type ProductSystemKey = typeof PRODUCT_SYSTEM_KEYS[number];

export const DEFAULT_PRODUCT_RECORD_COLUMNS: PerformanceRecordColumn[] = [
    { key: RAW_MATERIAL_FIELD_KEY, label: 'Materia prima', data_type: 'integer', is_calculated: false },
    { key: GROSS_WEIGHT_FIELD_KEY, label: 'Peso bruto', data_type: 'number', is_calculated: false },
    { key: NET_WEIGHT_FIELD_KEY, label: 'Peso neto', data_type: 'number', is_calculated: true },
];

export const isProductSystemKey = (key: string): key is ProductSystemKey =>
    (PRODUCT_SYSTEM_KEYS as readonly string[]).includes(key);

export const getProductRecordValue = (record: WeeklyPlanTaskProductRecord, key: string): PalletValue => {
    if (key === RAW_MATERIAL_FIELD_KEY) return record.raw_material_id;
    return isProductSystemKey(key) ? record[key] : record.extra_values[key] ?? null;
};
