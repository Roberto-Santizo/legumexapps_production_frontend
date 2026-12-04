import { PercentValue, ProductionMeterBlock, SummaryFact, formatDecimal, formatHours, formatInteger, formatPounds, type DashboardWeeklyFinishedTasks } from "@/features/dashboard/dashboard";

type Props = {
    data: DashboardWeeklyFinishedTasks;
};

export function FinishedSummary({ data }: Props) {
    return (
        <div className="grid border-b border-line lg:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="border-b border-line px-6 py-6 lg:border-b-0 lg:border-r">
                <ProductionMeterBlock
                    label="Cajas producidas"
                    unit="cajas"
                    produced={data.produced_boxes}
                    planned={data.planned_boxes}
                    pct={data.boxes_progress_pct}
                />
            </div>

            <dl className="divide-y divide-line px-6 py-3">
                <SummaryFact label="Tareas finalizadas" value={formatInteger(data.finished_tasks)} />
                <SummaryFact label="Tarimas" value={formatDecimal(data.produced_pallets)} />
                <SummaryFact label="Libras registradas" value={formatPounds(data.recorded_pounds)} />
                <SummaryFact label="Eficiencia de horas" value={<PercentValue value={data.hours_efficiency_pct} />} detail={`${formatHours(data.actual_hours)} reales`} />
                <SummaryFact label="Tiempo muerto" value={formatHours(data.timeout_hours)} />
                <SummaryFact label="Merma" value={formatPounds(data.waste_pounds)} />
            </dl>
        </div>
    );
}
