import { DashboardPanel, LiveBadge, OpenTimeoutItem, useDashboardTimeouts, type DashboardRange } from "@/features/dashboard/dashboard";

type Props = {
    range: DashboardRange;
    className?: string;
};

export function DashboardOpenTimeoutsSection({ range, className }: Props) {
    const { data, isLoading, isFetching, error } = useDashboardTimeouts(range);
    const open = data?.open ?? [];

    return (
        <DashboardPanel
            className={className}
            title="Paros en curso"
            description="Tiempos muertos abiertos ahora, sin importar el rango"
            aside={data && <LiveBadge count={data.open_count} />}
            isLoading={isLoading}
            isRefreshing={isFetching && !isLoading}
            error={error}
            isEmpty={open.length === 0}
            emptyMessage="Ninguna línea está detenida en este momento."
            skeletonRows={5}
        >
            <ul className="max-h-[19rem] divide-y divide-line overflow-y-auto">
                {open.map(timeout => <OpenTimeoutItem key={timeout.id} timeout={timeout} />)}
            </ul>
        </DashboardPanel>
    );
}
