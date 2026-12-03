import { useState } from "react";
import { DailyTrendChart, DashboardPanel, SegmentedControl, TREND_METRIC_OPTIONS, buildTrendChartData, hasTrendActivity, useDashboardDailyTrend, type DashboardRange, type TrendMetric } from "@/features/dashboard/dashboard";

type Props = {
    range: DashboardRange;
    className?: string;
};

export function DashboardTrendSection({ range, className }: Props) {
    const [metric, setMetric] = useState<TrendMetric>('boxes');
    const { data, isLoading, isFetching, error } = useDashboardDailyTrend(range);
    const days = data ?? [];

    return (
        <DashboardPanel
            className={className}
            title="Tendencia diaria"
            description="Planificado contra registrado por día de operación"
            aside={<SegmentedControl label="Unidad de la gráfica" options={TREND_METRIC_OPTIONS} value={metric} onChange={setMetric} />}
            isLoading={isLoading}
            isRefreshing={isFetching && !isLoading}
            error={error}
            isEmpty={!hasTrendActivity(days)}
            emptyMessage="Sin producción planificada en estos días."
            skeletonRows={7}
        >
            <DailyTrendChart data={buildTrendChartData(days, metric)} unit={metric === 'boxes' ? 'cajas' : 'lb'} />
        </DashboardPanel>
    );
}
