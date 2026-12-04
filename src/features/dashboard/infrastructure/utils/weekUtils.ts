import { getIsoWeekDates, parseDateValue } from "@/features/shared/shared";
import type { DashboardWeekOption, DashboardWeekRef } from "@/features/dashboard/dashboard";
import type { WeeklyPlan } from "@/features/weekly-plans/weekly-plans";

export const DASHBOARD_PERMISSION = 'dashboards.view' as const;

export const WEEKLY_PLANS_PERMISSION = 'weekly-plans.view' as const;

export const DASHBOARD_LIVE_REFRESH_MS = 60_000;

export const CURRENT_WEEK_VALUE = '';

export type WeekStep = 'previous' | 'next';

const longDateFormatter = new Intl.DateTimeFormat('es-GT', { day: 'numeric', month: 'long', year: 'numeric' });
const dayMonthFormatter = new Intl.DateTimeFormat('es-GT', { day: 'numeric', month: 'long' });

export const formatWeekTitle = ({ week, year }: Pick<DashboardWeekRef, 'week' | 'year'>): string =>
    `Semana ${week} · ${year}`;

export const getWeekDates = ({ week, year }: Pick<DashboardWeekRef, 'week' | 'year'>): string[] =>
    getIsoWeekDates(week, year);

export const formatWeekSpan = (ref: Pick<DashboardWeekRef, 'week' | 'year'>): string => {
    const dates = getWeekDates(ref);
    const start = parseDateValue(dates[0]);
    const end = parseDateValue(dates[dates.length - 1]);

    if (start.getFullYear() !== end.getFullYear()) {
        return `${longDateFormatter.format(start)} al ${longDateFormatter.format(end)}`;
    }

    if (start.getMonth() !== end.getMonth()) {
        return `${dayMonthFormatter.format(start)} al ${longDateFormatter.format(end)}`;
    }

    return `${start.getDate()} al ${longDateFormatter.format(end)}`;
};

export const buildWeekOptions = (plans: WeeklyPlan[]): DashboardWeekOption[] =>
    [...plans]
        .sort((a, b) => b.year - a.year || b.week - a.week)
        .map(plan => ({ value: `${plan.id}`, label: formatWeekTitle(plan) }));

export const getAdjacentWeek = (options: DashboardWeekOption[], value: string, step: WeekStep): DashboardWeekOption | null => {
    const index = options.findIndex(option => option.value === value);

    if (index === -1) return null;

    return options[step === 'previous' ? index + 1 : index - 1] ?? null;
};

export const dashboardQueryKey = (name: string, weeklyPlanId: string = CURRENT_WEEK_VALUE) =>
    ['getDashboard', name, weeklyPlanId] as const;

export const WEEKLY_PLAN_TASKS_PERMISSION = 'weekly-plan-tasks.view' as const;

export const getTaskPath = (id: number): string => `/planes-semanales/tareas/${id}`;
