import { DashboardPanel, HoursBarList, buildTimeoutLineBars, buildTimeoutReasonBars, formatCount, formatHours, useDashboardTimeouts, type DashboardRange } from "@/features/dashboard/dashboard";

type Props = {
    range: DashboardRange;
};

export function DashboardTimeoutsSection({ range }: Props) {
    const { data, isLoading, isFetching, error } = useDashboardTimeouts(range);

    return (
        <DashboardPanel
            title="Tiempos muertos"
            description="Paros iniciados en el rango, de mayor a menor duración"
            aside={data && (
                <p className="text-right text-xs text-ink-muted">
                    <span className="block text-[15px] font-semibold text-ink tabular-nums">{formatHours(data.total_hours)}</span>
                    {formatCount(data.timeouts_count, 'paro', 'paros')}
                </p>
            )}
            isLoading={isLoading}
            isRefreshing={isFetching && !isLoading}
            error={error}
            isEmpty={data?.timeouts_count === 0}
            emptyMessage="No se registraron tiempos muertos en este rango."
            skeletonRows={6}
        >
            {data && (
                <div className="grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
                    <HoursBarList title="Por motivo" items={buildTimeoutReasonBars(data.by_reason)} />
                    <HoursBarList title="Por línea" items={buildTimeoutLineBars(data.by_line)} />
                </div>
            )}
        </DashboardPanel>
    );
}
