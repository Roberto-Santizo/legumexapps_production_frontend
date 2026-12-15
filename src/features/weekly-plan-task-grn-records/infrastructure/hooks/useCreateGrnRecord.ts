import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotification } from "@/features/shared/shared";
import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { grnRecordLabel, invalidateGrnRecordQueries, useGrnRecordErrorHandler, weeklyPlanTaskGrnRecordProvider, type GrnRecordPayload, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Options = {
    weeklyPlanTaskId: string;
    onSuccess: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onFormErrors: (errors: PerformanceRecordFormErrors) => void;
}

export function useCreateGrnRecord({ weeklyPlanTaskId, onSuccess, onFormErrors }: Options) {
    const notification = useNotification();
    const queryClient = useQueryClient();
    const handleError = useGrnRecordErrorHandler(weeklyPlanTaskId, onFormErrors);

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: GrnRecordPayload) =>
            weeklyPlanTaskGrnRecordProvider.createGrnRecord({ ...payload, weekly_plan_task_id: Number(weeklyPlanTaskId) }),
        onSuccess: (grnRecord) => {
            notification.success(`${grnRecordLabel(grnRecord)} registrado`);
            invalidateGrnRecordQueries(queryClient, weeklyPlanTaskId);
            onSuccess(grnRecord);
        },
        onError: handleError
    });

    return { createGrnRecord: mutate, isCreatingGrn: isPending };
}
