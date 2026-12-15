import { usePermissions } from "@/features/shared/shared";
import type { GrnRecordPermissions } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export function useGrnRecordPermissions(): GrnRecordPermissions {
    const { hasPermission } = usePermissions();

    return {
        canExecute: hasPermission('weekly-plan-tasks.execute'),
        canCorrectClosed: hasPermission('weekly-plan-task-grn-records.update')
    };
}
