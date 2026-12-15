import { getGrnRecordAccess, type GrnRecordPermissions, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export type ProductCaptureStep = 'grn' | 'new-grn' | 'edit-grn' | 'close-grn' | 'product';

export type ProductCaptureWizardState = {
    step: ProductCaptureStep;
    grnRecord: WeeklyPlanTaskGrnRecord | null;
}

export const PRODUCT_CAPTURE_STEP_TITLES: Record<ProductCaptureStep, string> = {
    'grn': 'Registrar producto · Elegir GRN',
    'new-grn': 'Registrar producto · Nuevo GRN',
    'edit-grn': 'Registrar producto · Editar GRN',
    'close-grn': 'Registrar producto · Cerrar GRN',
    'product': 'Registrar producto'
};

export const PRODUCT_CAPTURE_STAGES = [
    { key: 'grn', label: 'GRN' },
    { key: 'product', label: 'Producto' },
] as const;

export const productCaptureStageIndex = (step: ProductCaptureStep): number => step === 'product' ? 1 : 0;

export const resolveWizardGrn = (grnRecords: WeeklyPlanTaskGrnRecord[], grnRecord: WeeklyPlanTaskGrnRecord | null): WeeklyPlanTaskGrnRecord | null =>
    grnRecord ? grnRecords.find(item => item.id === grnRecord.id) ?? grnRecord : null;

export function isProductCaptureStepAllowed(step: ProductCaptureStep, grnRecord: WeeklyPlanTaskGrnRecord | null, permissions: GrnRecordPermissions): boolean {
    if (step === 'grn') return true;
    if (step === 'new-grn') return permissions.canExecute;
    if (!grnRecord) return false;

    const access = getGrnRecordAccess(grnRecord, permissions);

    return step === 'close-grn' ? access.canClose : access.canWrite;
}
