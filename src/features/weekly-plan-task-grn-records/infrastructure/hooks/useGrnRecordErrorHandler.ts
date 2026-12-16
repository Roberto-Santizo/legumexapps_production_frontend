import { useQueryClient } from "@tanstack/react-query";
import { useNotification } from "@/features/shared/shared";
import { PerformanceRecordValidationError, type PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { getGrnRuleErrorField, invalidateGrnRecordQueries, shouldRefreshGrnRecords, splitGrnRecordErrors } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export function useGrnRecordErrorHandler(weeklyPlanTaskId: string, onFormErrors?: (errors: PerformanceRecordFormErrors) => void) {
    const notification = useNotification();
    const queryClient = useQueryClient();

    return (error: Error) => {
        if (onFormErrors && error instanceof PerformanceRecordValidationError) {
            onFormErrors(splitGrnRecordErrors(error.errors));
            return;
        }

        const ruleField = getGrnRuleErrorField(error.message);

        if (onFormErrors && ruleField) {
            onFormErrors({ byField: { [ruleField]: error.message }, general: [] });
            return;
        }

        notification.error(error.message);

        if (shouldRefreshGrnRecords(error.message)) invalidateGrnRecordQueries(queryClient, weeklyPlanTaskId);
    };
}
