import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotification } from "@/features/shared/shared";
import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { grnCloseWarning, grnRecordLabel, invalidateGrnRecordQueries, toGrnClosingPayload, useGrnRecordErrorHandler, weeklyPlanTaskGrnRecordProvider, type GrnClosingForm, type GrnRecordCloseVariables, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Options = {
    weeklyPlanTaskId: string;
    onSuccess: () => void;
    onFormErrors: (errors: PerformanceRecordFormErrors) => void;
}

export function useCloseGrnRecord({ weeklyPlanTaskId, onSuccess, onFormErrors }: Options) {
    const notification = useNotification();
    const queryClient = useQueryClient();
    const handleError = useGrnRecordErrorHandler(weeklyPlanTaskId, onFormErrors);

    const { mutate, isPending } = useMutation({
        mutationFn: ({ id, payload }: GrnRecordCloseVariables) => weeklyPlanTaskGrnRecordProvider.closeGrnRecordById(id, payload),
        onSuccess: (message) => {
            notification.success(message);
            invalidateGrnRecordQueries(queryClient, weeklyPlanTaskId);
            onSuccess();
        },
        onError: handleError
    });

    const closeGrnRecord = (grnRecord: WeeklyPlanTaskGrnRecord, form: GrnClosingForm) =>
        notification.question(`¿Desea cerrar el ${grnRecordLabel(grnRecord)}?`, 'Cerrar GRN', grnCloseWarning(), () =>
            mutate({ id: String(grnRecord.id), payload: toGrnClosingPayload(form) }));

    return { closeGrnRecord, isClosingGrn: isPending };
}
