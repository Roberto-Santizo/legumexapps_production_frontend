import type { LineField } from "@/features/line-fields/line-fields";
import { getCaptureBlocker, type PerformanceRecordCaptureBlocker } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { RAW_MATERIAL_FIELD_KEY } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type ProductCaptureState = {
    status: number;
    lineName: string;
    isCaptureLine: boolean | null;
    inputFieldsCount: number;
    hasRawMaterialField: boolean;
}

export const toProductItemFields = (fields: LineField[]): LineField[] =>
    fields
        .filter(field => field.level === 'item')
        .sort((a, b) => a.order - b.order || a.id - b.id);

export const hasRawMaterialField = (fields: LineField[]): boolean =>
    fields.some(field => field.key === RAW_MATERIAL_FIELD_KEY);

export function getProductCaptureBlocker({ hasRawMaterialField, ...state }: ProductCaptureState, action: 'register' | 'edit'): PerformanceRecordCaptureBlocker | null {
    const blocker = getCaptureBlocker({ ...state, captureType: 'product' }, action);

    if (blocker) return blocker;

    if (!hasRawMaterialField) return {
        title: 'Línea sin materia prima configurada',
        message: `Asigna el campo Materia prima a la línea ${state.lineName} para registrar productos.`
    };

    return null;
}
