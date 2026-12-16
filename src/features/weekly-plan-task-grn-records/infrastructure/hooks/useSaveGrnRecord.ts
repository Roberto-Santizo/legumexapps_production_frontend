import { useNotification } from "@/features/shared/shared";
import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { changedGrnRecordValues, toGrnRecordEditPayload, toGrnRecordPayload, useCreateGrnRecord, useUpdateGrnRecord, type GrnRecordForm, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Options = {
    weeklyPlanTaskId: string;
    editingGrn: WeeklyPlanTaskGrnRecord | null;
    onCreated: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onUpdated: () => void;
    onFormErrors: (errors: PerformanceRecordFormErrors) => void;
}

export function useSaveGrnRecord({ weeklyPlanTaskId, editingGrn, onCreated, onUpdated, onFormErrors }: Options) {
    const notification = useNotification();
    const { createGrnRecord, isCreatingGrn } = useCreateGrnRecord({ weeklyPlanTaskId, onSuccess: onCreated, onFormErrors });
    const { updateGrnRecord, isUpdatingGrn } = useUpdateGrnRecord({ weeklyPlanTaskId, onSuccess: onUpdated, onFormErrors });

    const saveGrnRecord = (form: GrnRecordForm) => {
        if (!editingGrn) {
            createGrnRecord(toGrnRecordPayload(form));
            return;
        }

        const changes = changedGrnRecordValues(editingGrn, toGrnRecordEditPayload(form, editingGrn.is_closed));

        if (Object.keys(changes).length === 0) {
            notification.information('No hay cambios para guardar');
            return;
        }

        updateGrnRecord({ id: String(editingGrn.id), payload: changes });
    };

    return { saveGrnRecord, isSavingGrn: isCreatingGrn || isUpdatingGrn };
}
