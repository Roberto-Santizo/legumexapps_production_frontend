import type { DashboardTimeoutLine, DashboardTimeoutReason } from "@/features/dashboard/dashboard";

export type HoursBarItem = {
    key: string;
    label: string;
    mono: boolean;
    hours: number;
    count: number;
};

export const buildTimeoutReasonBars = (reasons: DashboardTimeoutReason[]): HoursBarItem[] =>
    reasons.map(reason => ({
        key: `reason-${reason.timeout_id}`,
        label: reason.timeout_name ?? 'Sin motivo',
        mono: false,
        hours: reason.hours,
        count: reason.timeouts_count,
    }));

export const buildTimeoutLineBars = (lines: DashboardTimeoutLine[]): HoursBarItem[] =>
    lines.map((line, index) => ({
        key: `line-${line.line_id ?? `none-${index}`}`,
        label: line.line_code ?? 'Sin línea',
        mono: line.line_code !== null,
        hours: line.hours,
        count: line.timeouts_count,
    }));
