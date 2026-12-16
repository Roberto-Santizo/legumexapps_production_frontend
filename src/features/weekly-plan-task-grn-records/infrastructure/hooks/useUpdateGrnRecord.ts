import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotification } from "@/features/shared/shared";
import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { invalidateGrnRecordQueries, useGrnRecordErrorHandler, weeklyPlanTaskGrnRecordProvider, type GrnRecordUpdateVariables } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Options = {
    weeklyPlanTaskId: string;
    onSuccess: () => void;
    onFormErrors: (errors: PerformanceRecordFormErrors) => void;
}

export function useUpdateGrnRecord({ weeklyPlanTaskId, onSuccess, onFormErrors }: Options) {
    const notification = useNotification();
    const queryClient = useQueryClient();
    const handleError = useGrnRecordErrorHandler(weeklyPlanTaskId, onFormErrors);

    const { mutate, isPending } = useMutation({
        mutationFn: ({ id, payload }: GrnRecordUpdateVariables) => weeklyPlanTaskGrnRecordProvider.updateGrnRecordById(id, payload),
        onSuccess: (message) => {
            notification.success(message);
            invalidateGrnRecordQueries(queryClient, weeklyPlanTaskId);
            onSuccess();
        },
        onError: handleError
    });

    return { updateGrnRecord: mutate, isUpdatingGrn: isPending };
}
