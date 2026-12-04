import { ComplianceSummary, DashboardPanel, DashboardTable, LineComplianceRow, PlanMeterLegend, useDashboardWeeklyLineCompliance, type DashboardTableHeader } from "@/features/dashboard/dashboard";

type Props = {
    weeklyPlanId: string;
};

const HEADERS: DashboardTableHeader[] = [
    { label: 'Línea' },
    { label: 'Tareas' },
    { label: 'Cajas' },
    { label: 'En progreso', align: 'right' },
    { label: 'Pendientes', align: 'right' },
];

export function DashboardComplianceSection({ weeklyPlanId }: Props) {
    const { data, isLoading, isFetching, error } = useDashboardWeeklyLineCompliance(weeklyPlanId);

    return (
        <DashboardPanel
            title="Cumplimiento del plan"
            description="Tareas con fecha de operación en la semana contra las finalizadas"
            aside={<PlanMeterLegend />}
            isLoading={isLoading}
            isRefreshing={isFetching && !isLoading}
            error={error}
            isEmpty={data?.scheduled_tasks === 0 && data.lines.length === 0}
            emptyMessage="Esta semana no tiene tareas programadas."
            skeletonRows={6}
        >
            {data && (
                <>
                    <ComplianceSummary compliance={data} />
                    <DashboardTable headers={HEADERS}>
                        {data.lines.map(line => <LineComplianceRow key={line.line_id} line={line} />)}
                    </DashboardTable>
                </>
            )}
        </DashboardPanel>
    );
}
