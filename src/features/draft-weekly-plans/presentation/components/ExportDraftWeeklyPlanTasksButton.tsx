import { Download } from "lucide-react";
import { useExportDraftWeeklyPlanTasks, type DraftWeeklyPlan } from "@/features/draft-weekly-plans/draft-weekly-plans";

type Props = {
    plan: DraftWeeklyPlan;
}

export function ExportDraftWeeklyPlanTasksButton({ plan }: Props) {
    const { exportTasks, isExporting } = useExportDraftWeeklyPlanTasks(plan);

    return (
        <button
            type="button"
            onClick={exportTasks}
            disabled={isExporting}
            aria-busy={isExporting}
            className="inline-flex h-10 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-[13.5px] font-semibold text-ink transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:text-ink-subtle"
        >
            <Download className="size-4" />
            {isExporting ? 'Exportando…' : 'Exportar a Excel'}
        </button>
    )
}
