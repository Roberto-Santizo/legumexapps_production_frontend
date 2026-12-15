import { defaultLineCaptureValues, type LineCaptureFormValues, type LineField } from "@/features/line-fields/line-fields";
import { changedCaptureValues, toCaptureFormValues, type PerformanceRecordValues } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { getProductRecordValue, type WeeklyPlanTaskProductRecord } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export const defaultProductRecordFormValues = (fields: LineField[]): LineCaptureFormValues =>
    defaultLineCaptureValues(fields);

export const toProductRecordFormValues = (fields: LineField[], record: WeeklyPlanTaskProductRecord): LineCaptureFormValues =>
    toCaptureFormValues(fields, key => getProductRecordValue(record, key));

export const changedProductRecordValues = (fields: LineField[], record: WeeklyPlanTaskProductRecord, values: LineCaptureFormValues): PerformanceRecordValues =>
    changedCaptureValues(fields, key => getProductRecordValue(record, key), values);
