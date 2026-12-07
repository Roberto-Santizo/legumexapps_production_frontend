import { FileDownIcon } from "lucide-react";
import { Can, SpinnerComponent } from "@/features/shared/shared";
import { useExportWeeklyPlanTaskTemplate, WEEKLY_PLAN_TASK_PRODUCTION_CONTROL_PERMISSION, type WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    task: WeeklyPlanTask;
}

export function ExportProductionControlButton({ task }: Props) {
    const { exportTemplate, isExporting } = useExportWeeklyPlanTaskTemplate();

    return (
        <Can permission={WEEKLY_PLAN_TASK_PRODUCTION_CONTROL_PERMISSION}>
            <button
                type="button"
                onClick={() => exportTemplate(task)}
                disabled={isExporting}
                aria-busy={isExporting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isExporting ? <SpinnerComponent /> : <FileDownIcon className="size-4" aria-hidden="true" />}
                Control de producción
            </button>
        </Can>
    );
}
