const decimalFormatter = new Intl.NumberFormat('es-GT', { maximumFractionDigits: 1 });
const integerFormatter = new Intl.NumberFormat('es-GT', { maximumFractionDigits: 0 });
const timeFormatter = new Intl.DateTimeFormat('es-GT', { hour: '2-digit', minute: '2-digit', hour12: false });
const dateTimeFormatter = new Intl.DateTimeFormat('es-GT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });

export const EMPTY_VALUE = '—';

export const formatDecimal = (value: number): string => decimalFormatter.format(value);

export const formatInteger = (value: number): string => integerFormatter.format(value);

export const formatPercent = (value: number | null): string =>
    value === null ? EMPTY_VALUE : `${decimalFormatter.format(value)}%`;

export const formatHours = (value: number): string => `${decimalFormatter.format(value)} h`;

export const formatPounds = (value: number): string => `${integerFormatter.format(value)} lb`;

export const formatCount = (value: number, singular: string, plural: string): string =>
    `${integerFormatter.format(value)} ${value === 1 ? singular : plural}`;

const parseApiDateTime = (value: string): Date | null => {
    const date = new Date(value.replace(' ', 'T'));
    return Number.isNaN(date.getTime()) ? null : date;
};

export const formatTimeoutStart = (value: string | null): string => {
    if (!value) return EMPTY_VALUE;

    const date = parseApiDateTime(value);
    if (!date) return value;

    const isToday = date.toDateString() === new Date().toDateString();

    return isToday ? `desde las ${timeFormatter.format(date)}` : `desde ${dateTimeFormatter.format(date)}`;
};

export const getProgressToneClass = (pct: number | null): string => {
    if (pct === null) return 'text-ink-subtle';
    if (pct >= 100) return 'text-brand-ink';
    if (pct >= 75) return 'text-ink';

    return 'text-amber-700';
};
