import { ExportProductionControlButton, TaskBackButton, type WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    task: WeeklyPlanTask;
}

function TaskFact({ label, code, value }: { label: string; code?: string; value: string }) {
    return (
        <div className="min-w-0 bg-surface px-3.5 py-2.5">
            <dt className="text-xs text-ink-muted">{label}</dt>
            <dd className="mt-0.5 line-clamp-2 text-sm font-medium text-ink">
                {code && <span className="mr-1.5 font-mono font-semibold">{code}</span>}
                {value}
            </dd>
        </div>
    )
}

export function AssignPersonelHeader({ task }: Props) {
    return (
        <header className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
                <TaskBackButton fallback={`/planes-semanales/${task.weekly_plan_id}`} />

                <div className="min-w-0 flex-1 basis-40">
                    <h1 className="text-xl font-semibold tracking-tight text-ink">Personal de la tarea</h1>
                    <p className="text-sm text-ink-muted">{task.status_message}</p>
                </div>

                <div className="[&>button]:min-h-12">
                    <ExportProductionControlButton task={task} />
                </div>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line min-[720px]:grid-cols-[2fr_1.5fr_1fr_1fr]">
                <TaskFact label="SKU" code={task.sku_code} value={task.sku_name} />
                <TaskFact label="Línea" code={task.line_code} value={task.line_name} />
                <TaskFact label="Destino" value={task.destination} />
                <TaskFact label="Día de operación" value={task.operation_date_string} />
            </dl>
        </header>
    )
}
