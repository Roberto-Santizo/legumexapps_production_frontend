import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotification } from "@/features/shared/shared";
import { grnDeleteWarning, grnRecordLabel, invalidateGrnRecordQueries, useGrnRecordErrorHandler, weeklyPlanTaskGrnRecordProvider, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export function useDeleteGrnRecord(weeklyPlanTaskId: string) {
    const notification = useNotification();
    const queryClient = useQueryClient();
    const handleError = useGrnRecordErrorHandler(weeklyPlanTaskId);

    const { mutate, isPending, variables } = useMutation({
        mutationFn: (grnRecordId: number) => weeklyPlanTaskGrnRecordProvider.deleteGrnRecordById(String(grnRecordId)),
        onSuccess: (message) => {
            notification.success(message);
            invalidateGrnRecordQueries(queryClient, weeklyPlanTaskId);
        },
        onError: handleError
    });

    const handleDeleteGrnRecord = (grnRecord: WeeklyPlanTaskGrnRecord) =>
        notification.question(`¿Desea eliminar el ${grnRecordLabel(grnRecord)}?`, 'Eliminar', grnDeleteWarning(grnRecord), () => mutate(grnRecord.id));

    return { handleDeleteGrnRecord, deletingGrnId: isPending ? variables ?? null : null };
}
