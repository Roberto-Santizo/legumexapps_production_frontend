import type { QueryClient } from "@tanstack/react-query";
import { weeklyPlanTaskQueryKey } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";

export const grnRecordsQueryKey = (weeklyPlanTaskId: string) => ['getWeeklyPlanTaskGrnRecords', weeklyPlanTaskId];

export const grnRecordQueryKey = (grnRecordId: string) => ['getWeeklyPlanTaskGrnRecordById', grnRecordId];

export function invalidateGrnRecordQueries(queryClient: QueryClient, weeklyPlanTaskId: string) {
    queryClient.invalidateQueries({ queryKey: grnRecordsQueryKey(weeklyPlanTaskId) });
    queryClient.invalidateQueries({ queryKey: ['getWeeklyPlanTaskGrnRecordById'] });
    queryClient.invalidateQueries({ queryKey: weeklyPlanTaskQueryKey(weeklyPlanTaskId) });
    queryClient.invalidateQueries({ queryKey: ['getWeeklyPlanTasksByLineDate'] });
}
