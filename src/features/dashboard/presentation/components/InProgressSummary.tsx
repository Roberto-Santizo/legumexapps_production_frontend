import { ProductionMeterBlock, SummaryFact, formatHours, formatInteger, type DashboardInProgressTasks } from "@/features/dashboard/dashboard";

type Props = {
    data: DashboardInProgressTasks;
};

export function InProgressSummary({ data }: Props) {
    return (
        <div className="grid border-b border-line lg:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="border-b border-line px-6 py-6 lg:border-b-0 lg:border-r">
                <ProductionMeterBlock
                    label="Libras registradas en las tareas abiertas"
                    unit="lb"
                    produced={data.recorded_pounds}
                    planned={data.planned_pounds}
                    pct={data.pounds_progress_pct}
                />
            </div>

            <dl className="divide-y divide-line px-6 py-3">
                <SummaryFact label="Tareas en progreso" value={formatInteger(data.tasks_count)} />
                <SummaryFact label="Líneas trabajando" value={formatInteger(data.lines_count)} />
                <SummaryFact label="Cajas planificadas" value={formatInteger(data.planned_boxes)} />
                <SummaryFact label="Horas planificadas" value={formatHours(data.planned_hours)} />
            </dl>
        </div>
    );
}
