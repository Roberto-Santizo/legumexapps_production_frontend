import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { useCloseGrnRecord, useDeleteGrnRecord, useSaveGrnRecord, type GrnClosingForm, type GrnRecordPickerActions } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import type { ProductCaptureWizard } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Options = {
    weeklyPlanTaskId: string;
    wizard: ProductCaptureWizard;
    onFormErrors: (errors: PerformanceRecordFormErrors | null) => void;
}

export function useProductCaptureGrnFlow({ weeklyPlanTaskId, wizard, onFormErrors }: Options) {
    const withClearedErrors = <T extends unknown[]>(action: (...args: T) => void) => (...args: T) => {
        onFormErrors(null);
        action(...args);
    };

    const { saveGrnRecord, isSavingGrn } = useSaveGrnRecord({
        weeklyPlanTaskId,
        editingGrn: wizard.editingGrn,
        onCreated: withClearedErrors(wizard.selectGrn),
        onUpdated: withClearedErrors(wizard.backToGrns),
        onFormErrors
    });

    const { closeGrnRecord, isClosingGrn } = useCloseGrnRecord({
        weeklyPlanTaskId,
        onSuccess: withClearedErrors(wizard.backToGrns),
        onFormErrors
    });

    const { handleDeleteGrnRecord, deletingGrnId } = useDeleteGrnRecord(weeklyPlanTaskId);

    const actions: GrnRecordPickerActions = {
        onSelect: withClearedErrors(wizard.selectGrn),
        onCreate: withClearedErrors(wizard.startNewGrn),
        onEdit: withClearedErrors(wizard.startEditGrn),
        onClose: withClearedErrors(wizard.startCloseGrn),
        onDelete: handleDeleteGrnRecord
    };

    const submitCloseGrn = (form: GrnClosingForm) => {
        if (wizard.closingGrn) closeGrnRecord(wizard.closingGrn, form);
    };

    return {
        actions,
        backToGrns: withClearedErrors(wizard.backToGrns),
        saveGrnRecord,
        submitCloseGrn,
        deletingGrnId,
        isSavingGrn,
        isClosingGrn
    };
}
