import { formatDateValue, getCurrentDate, parseDateValue } from "@/features/shared/shared";
import type { DashboardRange, DashboardRangePreset } from "@/features/dashboard/dashboard";

export const DASHBOARD_PERMISSION = 'dashboards.view' as const;

export const DASHBOARD_MAX_RANGE_DAYS = 92;

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const DAY_IN_MS = 24 * 60 * 60 * 1000;

const addDays = (date: Date, days: number): Date =>
    new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

export const getTodayRange = (): DashboardRange => {
    const today = getCurrentDate();
    return { startDate: today, endDate: today };
};

export const getRangeDays = ({ startDate, endDate }: DashboardRange): number =>
    Math.round((parseDateValue(endDate).getTime() - parseDateValue(startDate).getTime()) / DAY_IN_MS) + 1;

export const getDashboardRangeError = (range: DashboardRange): string | null => {
    if (!DATE_PATTERN.test(range.startDate) || !DATE_PATTERN.test(range.endDate)) {
        return 'Selecciona una fecha inicial y una fecha final';
    }

    if (range.endDate < range.startDate) {
        return 'La fecha final no puede ser menor a la fecha inicial';
    }

    if (getRangeDays(range) > DASHBOARD_MAX_RANGE_DAYS) {
        return `El rango de fechas no puede ser mayor a ${DASHBOARD_MAX_RANGE_DAYS} días`;
    }

    return null;
};

export const getDashboardRangePresets = (today: Date = new Date()): DashboardRangePreset[] => {
    const todayValue = formatDateValue(today);
    const weekStart = addDays(today, -((today.getDay() + 6) % 7));
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const yesterday = formatDateValue(addDays(today, -1));

    return [
        { key: 'today', label: 'Hoy', range: { startDate: todayValue, endDate: todayValue } },
        { key: 'yesterday', label: 'Ayer', range: { startDate: yesterday, endDate: yesterday } },
        { key: 'week', label: 'Esta semana', range: { startDate: formatDateValue(weekStart), endDate: todayValue } },
        { key: 'last7', label: 'Últimos 7 días', range: { startDate: formatDateValue(addDays(today, -6)), endDate: todayValue } },
        { key: 'month', label: 'Este mes', range: { startDate: formatDateValue(monthStart), endDate: todayValue } },
    ];
};

export const isSameRange = (a: DashboardRange, b: DashboardRange): boolean =>
    a.startDate === b.startDate && a.endDate === b.endDate;

export const normalizeRangeStart = (range: DashboardRange, startDate: string): DashboardRange => ({
    startDate,
    endDate: range.endDate < startDate ? startDate : range.endDate,
});

export const normalizeRangeEnd = (range: DashboardRange, endDate: string): DashboardRange => ({
    startDate: range.startDate > endDate ? endDate : range.startDate,
    endDate,
});

const longDateFormatter = new Intl.DateTimeFormat('es-GT', { day: 'numeric', month: 'long', year: 'numeric' });
const dayMonthFormatter = new Intl.DateTimeFormat('es-GT', { day: 'numeric', month: 'long' });
const dayFormatter = new Intl.DateTimeFormat('es-GT', { day: 'numeric' });

export const formatRangeLabel = (range: DashboardRange): string => {
    const start = parseDateValue(range.startDate);
    const end = parseDateValue(range.endDate);

    if (range.startDate === range.endDate) return longDateFormatter.format(start);

    if (start.getFullYear() !== end.getFullYear()) {
        return `${longDateFormatter.format(start)} al ${longDateFormatter.format(end)}`;
    }

    if (start.getMonth() !== end.getMonth()) {
        return `${dayMonthFormatter.format(start)} al ${longDateFormatter.format(end)}`;
    }

    return `${dayFormatter.format(start)} al ${longDateFormatter.format(end)}`;
};

export const dashboardQueryKey = (name: string, range: DashboardRange) =>
    ['getDashboard', name, range.startDate, range.endDate] as const;
