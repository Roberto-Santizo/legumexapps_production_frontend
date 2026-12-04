import { TimelineStep } from "@/features/shared/shared";
import { TimeoutHoursStat } from "@/features/weekly-plan-task-timeouts/weekly-plan-task-timeouts";
import { formatUtcDateTime, PoundsStat, type WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    task: WeeklyPlanTask;
}

export function WeeklyPlanTaskSummaryAside({ task }: Props) {
    return (
        <aside className="space-y-5 xl:sticky xl:top-0">
            <section className="space-y-2.5">
                <h2 className="text-[13px] font-semibold text-ink">Ejecución</h2>
                <div className="flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
                    <TimelineStep label="Programada" date={task.operation_date_string} />
                    <TimelineStep label="Inicio" date={formatUtcDateTime(task.start_date)} />
                    <TimelineStep label="Fin" date={formatUtcDateTime(task.end_date)} />
                </div>
            </section>

            <section className="space-y-2.5">
                <h2 className="text-[13px] font-semibold text-ink">Indicadores</h2>
                <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
                    <div className="flex items-baseline justify-between gap-3 px-5 py-4">
                        <p className="text-[12px] text-ink-subtle">Horas</p>
                        <p className="font-mono text-lg tabular-nums text-ink">{task.hours}</p>
                    </div>
                    <TimeoutHoursStat timeoutHours={task.timeout_hours} stopped={task.open_timeout_id !== null} />
                    <PoundsStat label="Libras pesadas" pounds={task.weighed_pounds} />
                    <PoundsStat label="Libras de desecho" pounds={task.waste_pounds} />
                </div>
            </section>
        </aside>
    )
}
