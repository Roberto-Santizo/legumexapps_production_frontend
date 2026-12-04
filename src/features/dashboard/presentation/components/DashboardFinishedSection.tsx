import { DashboardPanel, DashboardTable, FinishedSummary, FinishedTaskRow, WeekDayChart, buildWeekDayChartData, useDashboardWeeklyFinishedTasks, type DashboardTableHeader } from "@/features/dashboard/dashboard";

type Props = {
    weeklyPlanId: string;
};

const HEADERS: DashboardTableHeader[] = [
    { label: 'Línea' },
    { label: 'Producto' },
    { label: 'Cajas' },
    { label: 'Eficiencia de horas' },
    { label: 'Tiempo muerto', align: 'right' },
    { label: 'Merma', align: 'right' },
    { label: 'Finalizó', align: 'right' },
];

export function DashboardFinishedSection({ weeklyPlanId }: Props) {
    const { data, isLoading, isFetching, error } = useDashboardWeeklyFinishedTasks(weeklyPlanId);

    return (
        <DashboardPanel
            title="Producción finalizada"
            description="Tareas cerradas de la semana, en el orden en que terminaron"
            isLoading={isLoading}
            isRefreshing={isFetching && !isLoading}
            error={error}
            isEmpty={data?.finished_tasks === 0}
            emptyMessage="Todavía no hay tareas finalizadas en esta semana."
            skeletonRows={7}
        >
            {data && (
                <>
                    <FinishedSummary data={data} />
                    <WeekDayChart data={buildWeekDayChartData(data, data.by_day)} />
                    <DashboardTable headers={HEADERS}>
                        {data.tasks.map(task => <FinishedTaskRow key={task.id} task={task} />)}
                    </DashboardTable>
                </>
            )}
        </DashboardPanel>
    );
}
