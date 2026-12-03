import { formatCount, formatHours, getMaxValue, getShare, type HoursBarItem } from "@/features/dashboard/dashboard";

type Props = {
    title: string;
    items: HoursBarItem[];
};

export function HoursBarList({ title, items }: Props) {
    const max = getMaxValue(items, item => item.hours);

    return (
        <div className="px-5 py-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">{title}</p>

            {items.length === 0 ? (
                <p className="py-6 text-center text-sm text-ink-muted">Sin registros.</p>
            ) : (
                <ul className="space-y-3">
                    {items.map(item => (
                        <li key={item.key}>
                            <div className="mb-1 flex items-baseline justify-between gap-3 text-[13px]">
                                <span className={`truncate text-ink ${item.mono ? 'font-mono text-[12.5px]' : ''}`}>{item.label}</span>
                                <span className="shrink-0 tabular-nums">
                                    <span className="font-semibold text-ink">{formatHours(item.hours)}</span>
                                    <span className="ml-1.5 text-xs text-ink-subtle">{formatCount(item.count, 'paro', 'paros')}</span>
                                </span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-canvas" aria-hidden="true">
                                <span
                                    className="block h-full rounded-full bg-amber-400 motion-safe:transition-[width] motion-safe:duration-700"
                                    style={{ width: `${getShare(item.hours, max)}%` }}
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
