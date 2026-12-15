import { useState } from "react";
import type { GrnRecordPermissions, WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import { isProductCaptureStepAllowed, resolveWizardGrn, type ProductCaptureStep, type ProductCaptureWizardState } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

const INITIAL_STATE: ProductCaptureWizardState = { step: 'grn', grnRecord: null };

export function useProductCaptureWizard(grnRecords: WeeklyPlanTaskGrnRecord[], permissions: GrnRecordPermissions) {
    const [state, setState] = useState<ProductCaptureWizardState>(INITIAL_STATE);

    const grnRecord = resolveWizardGrn(grnRecords, state.grnRecord);
    const step = isProductCaptureStepAllowed(state.step, grnRecord, permissions) ? state.step : 'grn';
    const grnOf = (target: ProductCaptureStep) => step === target ? grnRecord : null;

    const goTo = (next: ProductCaptureStep, target: WeeklyPlanTaskGrnRecord | null = null) =>
        setState({ step: next, grnRecord: target });

    return {
        step,
        selectedGrn: grnOf('product'),
        editingGrn: grnOf('edit-grn'),
        closingGrn: grnOf('close-grn'),
        selectGrn: (target: WeeklyPlanTaskGrnRecord) => goTo('product', target),
        startNewGrn: () => goTo('new-grn'),
        startEditGrn: (target: WeeklyPlanTaskGrnRecord) => goTo('edit-grn', target),
        startCloseGrn: (target: WeeklyPlanTaskGrnRecord) => goTo('close-grn', target),
        backToGrns: () => goTo('grn'),
        reset: () => setState(INITIAL_STATE)
    };
}

export type ProductCaptureWizard = ReturnType<typeof useProductCaptureWizard>;
