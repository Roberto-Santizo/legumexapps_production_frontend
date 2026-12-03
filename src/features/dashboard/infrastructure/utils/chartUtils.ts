import { parseDateValue } from "@/features/shared/shared";
import type { DashboardDailyTrendDay, DashboardStatusCount } from "@/features/dashboard/dashboard";

export type TrendMetric = 'boxes' | 'pounds';

export type TrendChartDatum = {
    date: string;
    label: string;
    planned: number;
    produced: number;
    pct: number | null;
};

export type PlanMeterGeometry = {
    planPosition: number;
    fillWidth: number;
    overshootWidth: number;
    hasPlan: boolean;
};

export type StatusSegment = DashboardStatusCount & {
    color: string;
    width: number;
};

export const TREND_METRIC_OPTIONS: { value: TrendMetric; label: string }[] = [
    { value: 'boxes', label: 'Cajas' },
    { value: 'pounds', label: 'Libras' },
];

export const TREND_COLORS = {
    planned: '#d0d8d8',
    produced: '#23a385',
};

export const STATUS_COLORS: Record<number, string> = {
    1: '#d0d8d8',
    2: '#a7cfc4',
    3: '#62b9a1',
    4: '#23a385',
    5: '#11604d',
};

const toPercent = (value: number, total: number): number => (total > 0 ? (value / total) * 100 : 0);

export const getPlanMeterGeometry = (produced: number, planned: number): PlanMeterGeometry => {
    const scale = Math.max(produced, planned);

    if (scale <= 0) return { planPosition: 0, fillWidth: 0, overshootWidth: 0, hasPlan: false };

    return {
        planPosition: toPercent(planned, scale),
        fillWidth: toPercent(Math.min(produced, planned), scale),
        overshootWidth: toPercent(Math.max(produced - planned, 0), scale),
        hasPlan: planned > 0,
    };
};

export const getShare = (value: number, max: number): number => toPercent(value, max);

export const getMaxValue = <T,>(items: T[], pick: (item: T) => number): number =>
    items.reduce((max, item) => Math.max(max, pick(item)), 0);

export const buildStatusSegments = (statuses: DashboardStatusCount[]): StatusSegment[] => {
    const total = statuses.reduce((sum, status) => sum + status.tasks_count, 0);

    return statuses.map(status => ({
        ...status,
        color: STATUS_COLORS[status.status] ?? STATUS_COLORS[1],
        width: toPercent(status.tasks_count, total),
    }));
};

const weekdayFormatter = new Intl.DateTimeFormat('es-GT', { weekday: 'short' });
const dayMonthFormatter = new Intl.DateTimeFormat('es-GT', { day: 'numeric', month: 'short' });

export const formatTrendLabel = (date: string, totalDays: number): string => {
    const value = parseDateValue(date);

    if (totalDays <= 14) return `${weekdayFormatter.format(value).replace('.', '')} ${value.getDate()}`;

    return dayMonthFormatter.format(value).replace('.', '');
};

export const formatTrendTooltipDate = (date: string): string =>
    new Intl.DateTimeFormat('es-GT', { weekday: 'long', day: 'numeric', month: 'long' }).format(parseDateValue(date));

export const buildTrendChartData = (days: DashboardDailyTrendDay[], metric: TrendMetric): TrendChartDatum[] =>
    days.map(day => ({
        date: day.date,
        label: formatTrendLabel(day.date, days.length),
        planned: metric === 'boxes' ? day.planned_boxes : day.planned_pounds,
        produced: metric === 'boxes' ? day.produced_boxes : day.recorded_pounds,
        pct: metric === 'boxes' ? day.boxes_progress_pct : day.pounds_progress_pct,
    }));

export const hasTrendActivity = (days: DashboardDailyTrendDay[]): boolean =>
    days.some(day => day.tasks_count > 0);

export const getPendingPattern = (gap: number): string =>
    `repeating-linear-gradient(135deg, var(--color-line-strong) 0 1.5px, transparent 1.5px ${gap}px)`;
