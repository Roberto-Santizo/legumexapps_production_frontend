import { useQuery } from "@tanstack/react-query";
import { missingPermissionError, usePermissions } from "@/features/shared/shared";
import { grnRecordsQueryKey, weeklyPlanTaskGrnRecordProvider } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export function useGrnRecords(weeklyPlanTaskId: string, enabled = true) {
    const { hasPermission } = usePermissions();
    const allowed = hasPermission('weekly-plan-tasks.view');

    const query = useQuery({
        queryKey: grnRecordsQueryKey(weeklyPlanTaskId),
        queryFn: () => weeklyPlanTaskGrnRecordProvider.getGrnRecords(weeklyPlanTaskId),
        enabled: enabled && !!weeklyPlanTaskId && allowed,
        retry: false
    });

    return {
        grnRecords: query.data ?? [],
        isLoading: query.isLoading,
        error: allowed ? query.error : missingPermissionError('weekly-plan-tasks.view')
    };
}
