import { DashboardPanel, DashboardTable, InProgressSummary, InProgressTaskRow, LiveBadge, useDashboardInProgressTasks, type DashboardTableHeader } from "@/features/dashboard/dashboard";

const HEADERS: DashboardTableHeader[] = [
    { label: 'Línea' },
    { label: 'Producto' },
    { label: 'Horas transcurridas' },
    { label: 'Libras' },
    { label: 'Estado' },
];

export function DashboardInProgressSection() {
    const { data, isLoading, isFetching, error } = useDashboardInProgressTasks();

    return (
        <DashboardPanel
            title="En planta ahora"
            description="Tareas en progreso, sin importar la semana. Se actualiza cada minuto"
            aside={data && <LiveBadge count={data.open_timeouts_count} />}
            isLoading={isLoading}
            isRefreshing={isFetching && !isLoading}
            error={error}
            isEmpty={data?.tasks_count === 0}
            emptyMessage="Ninguna línea tiene tareas en progreso en este momento."
            skeletonRows={6}
        >
            {data && (
                <>
                    <InProgressSummary data={data} />
                    <DashboardTable headers={HEADERS}>
                        {data.tasks.map(task => <InProgressTaskRow key={task.id} task={task} />)}
                    </DashboardTable>
                </>
            )}
        </DashboardPanel>
    );
}
