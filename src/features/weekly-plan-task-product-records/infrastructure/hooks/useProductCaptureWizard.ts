import { useState } from "react";
import type { WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import type { ProductCaptureStep } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

const resolveGrn = (grnRecords: WeeklyPlanTaskGrnRecord[], grnRecord: WeeklyPlanTaskGrnRecord | null) =>
    grnRecord ? grnRecords.find(item => item.id === grnRecord.id) ?? grnRecord : null;

export function useProductCaptureWizard(grnRecords: WeeklyPlanTaskGrnRecord[]) {
    const [step, setStep] = useState<ProductCaptureStep>('grn');
    const [selected, setSelected] = useState<WeeklyPlanTaskGrnRecord | null>(null);
    const [editing, setEditing] = useState<WeeklyPlanTaskGrnRecord | null>(null);

    const selectedGrn = resolveGrn(grnRecords, selected);
    const editingGrn = resolveGrn(grnRecords, editing);

    const selectGrn = (grnRecord: WeeklyPlanTaskGrnRecord) => {
        setEditing(null);
        setSelected(grnRecord);
        setStep('product');
    };

    const startNewGrn = () => {
        setEditing(null);
        setStep('new-grn');
    };

    const startEditGrn = (grnRecord: WeeklyPlanTaskGrnRecord) => {
        setSelected(null);
        setEditing(grnRecord);
        setStep('edit-grn');
    };

    const backToGrns = () => {
        setSelected(null);
        setEditing(null);
        setStep('grn');
    };

    return { step, selectedGrn, editingGrn, selectGrn, startNewGrn, startEditGrn, backToGrns, reset: backToGrns };
}
