import { parseDateValue } from "@/features/shared/shared";
import type { DashboardCompliance, DashboardFinishedDay, DashboardWeekRef } from "@/features/dashboard/dashboard";
import { getWeekDates } from "./weekUtils";

export type PlanMeterTone = 'gain' | 'delay';

export type PlanMeterGeometry = {
    planPosition: number;
    fillWidth: number;
    overshootWidth: number;
    hasPlan: boolean;
};

export type ComplianceSegment = {
    key: string;
    label: string;
    count: number;
    width: number;
    className: string;
    color: string;
};

export type WeekDayDatum = {
    date: string;
    label: string;
    boxes: number;
    tasks: number;
};

export const WEEK_DAY_BAR_COLOR = '#23a385';

export const PIE_TRACK_COLOR = '#e3e8e8';

export const PIE_TOOLTIP_STYLE = { borderRadius: 8, borderColor: '#e3e8e8', fontSize: 12, color: '#2f3b3a' };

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

export const getOvershootClass = (tone: PlanMeterTone): string =>
    tone === 'delay' ? 'bg-amber-500' : 'bg-brand-ink';

export const buildComplianceSegments = (compliance: DashboardCompliance): ComplianceSegment[] => {
    const segments = [
        { key: 'finished', label: 'Finalizadas', count: compliance.finished_tasks, className: 'bg-brand-ink', color: '#11604d' },
        { key: 'in_progress', label: 'En progreso', count: compliance.in_progress_tasks, className: 'bg-brand', color: '#23a385' },
        { key: 'pending', label: 'Pendientes', count: compliance.pending_tasks, className: 'bg-line-strong', color: '#d0d8d8' },
    ];
    const total = segments.reduce((sum, segment) => sum + segment.count, 0);

    return segments.map(segment => ({ ...segment, width: toPercent(segment.count, total) }));
};

const weekdayFormatter = new Intl.DateTimeFormat('es-GT', { weekday: 'short' });

export const formatWeekDayLabel = (date: string): string => {
    const value = parseDateValue(date);
    return `${weekdayFormatter.format(value).replace('.', '')} ${value.getDate()}`;
};

export const formatWeekDayTooltip = (date: string): string =>
    new Intl.DateTimeFormat('es-GT', { weekday: 'long', day: 'numeric', month: 'long' }).format(parseDateValue(date));

export const buildWeekDayChartData = (ref: Pick<DashboardWeekRef, 'week' | 'year'>, days: DashboardFinishedDay[]): WeekDayDatum[] => {
    const byDate = new Map(days.map(day => [day.date, day]));

    return getWeekDates(ref).map(date => ({
        date,
        label: formatWeekDayLabel(date),
        boxes: byDate.get(date)?.produced_boxes ?? 0,
        tasks: byDate.get(date)?.finished_tasks ?? 0,
    }));
};

export const getPendingPattern = (gap: number): string =>
    `repeating-linear-gradient(135deg, var(--color-line-strong) 0 1.5px, transparent 1.5px ${gap}px)`;

export const getVisibleComplianceSegments = (segments: ComplianceSegment[]): ComplianceSegment[] =>
    segments.filter(segment => segment.count > 0);
