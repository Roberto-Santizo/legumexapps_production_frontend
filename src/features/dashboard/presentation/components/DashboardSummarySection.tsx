import { DashboardPanel, PercentValue, PlanMeterLegend, ProductionMeterBlock, SummaryFact, TaskStatusBar, formatDecimal, formatHours, formatInteger, formatPounds, useDashboardSummary, type DashboardRange } from "@/features/dashboard/dashboard";

type Props = {
    range: DashboardRange;
};

export function DashboardSummarySection({ range }: Props) {
    const { data, isLoading, isFetching, error } = useDashboardSummary(range);

    return (
        <DashboardPanel
            title="Avance contra el plan"
            description="Cajas y libras de las tareas con fecha de operación en el rango"
            aside={<PlanMeterLegend />}
            isLoading={isLoading}
            isRefreshing={isFetching && !isLoading}
            error={error}
            isEmpty={data?.tasks_count === 0}
            emptyMessage="No hay tareas con fecha de operación en este rango."
            skeletonRows={6}
        >
            {data && (
                <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_18rem]">
                    <div className="border-b border-line px-6 py-6 lg:border-b-0 lg:border-r">
                        <ProductionMeterBlock
                            label="Cajas producidas"
                            unit="cajas"
                            produced={data.produced_boxes}
                            planned={data.planned_boxes}
                            pct={data.boxes_progress_pct}
                        />
                    </div>

                    <div className="border-b border-line px-6 py-6 lg:border-b-0 lg:border-r">
                        <ProductionMeterBlock
                            label="Libras registradas"
                            unit="lb"
                            produced={data.recorded_pounds}
                            planned={data.planned_pounds}
                            pct={data.pounds_progress_pct}
                        />
                    </div>

                    <dl className="divide-y divide-line px-6 py-3">
                        <SummaryFact label="Tareas finalizadas" value={formatInteger(data.finished_tasks)} detail={`de ${formatInteger(data.tasks_count)}`} />
                        <SummaryFact label="En progreso" value={formatInteger(data.in_progress_tasks)} />
                        <SummaryFact label="Tarimas" value={formatDecimal(data.produced_pallets)} detail={`de ${formatDecimal(data.planned_pallets)}`} />
                        <SummaryFact label="Eficiencia de horas" value={<PercentValue value={data.hours_efficiency_pct} />} detail={`${formatHours(data.actual_hours)} reales`} />
                        <SummaryFact label="Tiempo muerto" value={formatHours(data.timeout_hours)} />
                        <SummaryFact label="Merma" value={formatPounds(data.waste_pounds)} />
                    </dl>

                    <div className="border-t border-line px-6 py-5 lg:col-span-3">
                        <p className="mb-3 text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">Tareas por estado</p>
                        <TaskStatusBar statuses={data.by_status} />
                    </div>
                </div>
            )}
        </DashboardPanel>
    );
}
