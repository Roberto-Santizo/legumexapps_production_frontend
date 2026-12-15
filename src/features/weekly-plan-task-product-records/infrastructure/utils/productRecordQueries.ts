import type { QueryClient } from "@tanstack/react-query";
import { invalidateGrnRecordQueries } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export const productRecordQueryKey = (recordId: string) => ['getWeeklyPlanTaskProductRecordById', recordId];

export const trimmedRawMaterialsQueryKey = ['getTrimmedRawMaterials'];

export const captureRecipientsQueryKey = ['getCaptureRecipients'];

export function invalidateProductRecordQueries(queryClient: QueryClient, weeklyPlanTaskId: string) {
    invalidateGrnRecordQueries(queryClient, weeklyPlanTaskId);
}
