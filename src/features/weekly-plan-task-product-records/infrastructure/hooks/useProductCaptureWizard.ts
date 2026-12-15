import { useState } from "react";
import type { WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import type { ProductCaptureStep } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export function useProductCaptureWizard(grnRecords: WeeklyPlanTaskGrnRecord[]) {
    const [step, setStep] = useState<ProductCaptureStep>('grn');
    const [selected, setSelected] = useState<WeeklyPlanTaskGrnRecord | null>(null);

    const selectedGrn = selected ? grnRecords.find(grnRecord => grnRecord.id === selected.id) ?? selected : null;

    const selectGrn = (grnRecord: WeeklyPlanTaskGrnRecord) => {
        setSelected(grnRecord);
        setStep('product');
    };

    const startNewGrn = () => setStep('new-grn');

    const backToGrns = () => {
        setSelected(null);
        setStep('grn');
    };

    const reset = () => {
        setSelected(null);
        setStep('grn');
    };

    return { step, selectedGrn, selectGrn, startNewGrn, backToGrns, reset };
}
