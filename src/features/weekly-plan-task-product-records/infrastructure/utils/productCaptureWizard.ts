export type ProductCaptureStep = 'grn' | 'new-grn' | 'edit-grn' | 'product';

export const PRODUCT_CAPTURE_STEP_TITLES: Record<ProductCaptureStep, string> = {
    'grn': 'Registrar producto · Elegir GRN',
    'new-grn': 'Registrar producto · Nuevo GRN',
    'edit-grn': 'Registrar producto · Editar GRN',
    'product': 'Registrar producto'
};

export const PRODUCT_CAPTURE_STAGES = [
    { key: 'grn', label: 'GRN' },
    { key: 'product', label: 'Producto' },
] as const;

export const productCaptureStageIndex = (step: ProductCaptureStep): number => step === 'product' ? 1 : 0;
