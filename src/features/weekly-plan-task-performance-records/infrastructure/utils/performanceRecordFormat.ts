import { formatNumber } from "@/features/shared/shared";
import type { DifferenceTone } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";

export const DIFFERENCE_TONE_TEXT: Record<DifferenceTone, string> = {
    under: 'text-[#a3402f]',
    over: 'text-brand-strong',
    even: 'text-ink-muted'
};

export const DIFFERENCE_TONE_BAR: Record<DifferenceTone, string> = {
    under: 'bg-[#a3402f]',
    over: 'bg-brand-strong',
    even: 'bg-ink-subtle'
};

const roundPounds = (value: number) => Math.round(value * 100) / 100;

export const formatPounds = (value: number) => formatNumber(roundPounds(value));

export function formatSignedPounds(value: number): string {
    const rounded = roundPounds(value);
    if (rounded > 0) return `+${formatNumber(rounded)}`;
    if (rounded < 0) return `−${formatNumber(Math.abs(rounded))}`;
    return '0';
}

export function formatSignedPercent(ratio: number): string {
    const percent = Math.round(ratio * 1000) / 10;
    if (percent > 0) return `+${percent}%`;
    if (percent < 0) return `−${Math.abs(percent)}%`;
    return '0%';
}

export function toNullableNumber(value: unknown): number | null {
    if (value === '' || value === null || value === undefined || typeof value === 'boolean') return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
}
