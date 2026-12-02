import type { CaptureType } from "@/features/capture-fields/capture-fields";
import { PerformanceRecordsSkeleton, WeeklyPlanTaskPerformanceRecordsPanel } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { WeeklyPlanTaskLotRecordsPanel } from "@/features/weekly-plan-task-lot-records/weekly-plan-task-lot-records";
import { WeeklyPlanTaskProductRecordsPanel } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import type { WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { PermissionNotice, usePermissions } from "@/features/shared/shared";

type Props = {
    task: WeeklyPlanTask;
    captureType: CaptureType | undefined;
    isLoading: boolean;
}

export function WeeklyPlanTaskCaptureRecordsPanel({ task, captureType, isLoading }: Props) {
    const { hasPermission } = usePermissions();
    const props = { weeklyPlanTaskId: String(task.id), lineCode: task.line_code, editable: task.status === 4 && hasPermission('weekly-plan-tasks.execute') };

    if (!hasPermission('lines.view')) return (
        <div className="rounded-xl border border-line bg-surface px-5 py-6">
            <PermissionNotice permission="lines.view" message="No se puede mostrar la producción registrada sin acceso a la línea." />
        </div>
    );

    if (isLoading) return <PerformanceRecordsSkeleton />;

    if (captureType === 'lot') return <WeeklyPlanTaskLotRecordsPanel {...props} />;

    if (captureType === 'product') return <WeeklyPlanTaskProductRecordsPanel {...props} />;

    return <WeeklyPlanTaskPerformanceRecordsPanel {...props} />;
}
