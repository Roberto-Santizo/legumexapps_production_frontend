import type { CaptureType } from "@/features/capture-fields/capture-fields";
import { PerformanceRecordsSkeleton, WeeklyPlanTaskPerformanceRecordsPanel } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { WeeklyPlanTaskLotRecordsPanel } from "@/features/weekly-plan-task-lot-records/weekly-plan-task-lot-records";
import { WeeklyPlanTaskProductRecordsPanel } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import type { WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { usePermissions } from "@/features/shared/shared";

type Props = {
    task: WeeklyPlanTask;
    captureType: CaptureType | undefined;
    isLoading: boolean;
}

export function WeeklyPlanTaskCaptureRecordsPanel({ task, captureType, isLoading }: Props) {
    const { hasPermission } = usePermissions();
    const props = { weeklyPlanTaskId: String(task.id), lineCode: task.line_code, editable: task.status === 4 && hasPermission('weekly-plan-tasks.execute') };

    if (isLoading) return <PerformanceRecordsSkeleton />;

    if (captureType === 'lot') return <WeeklyPlanTaskLotRecordsPanel {...props} />;

    if (captureType === 'product') return <WeeklyPlanTaskProductRecordsPanel {...props} />;

    return <WeeklyPlanTaskPerformanceRecordsPanel {...props} />;
}
