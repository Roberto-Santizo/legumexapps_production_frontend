import { getDashboardRangePresets, isSameRange, normalizeRangeEnd, normalizeRangeStart, type DashboardRange } from "@/features/dashboard/dashboard";

type Props = {
    range: DashboardRange;
    onChange: (range: DashboardRange) => void;
};

const DATE_INPUT_CLASS = 'rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[13px] tabular-nums text-ink shadow-sm transition-colors hover:border-line-strong focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';

export function DashboardRangePicker({ range, onChange }: Props) {
    const presets = getDashboardRangePresets();

    return (
        <div className="flex flex-col items-stretch gap-2 sm:items-end">
            <div className="flex flex-wrap gap-1 rounded-xl border border-line bg-surface p-1 shadow-sm" role="group" aria-label="Rangos rápidos">
                {presets.map(preset => {
                    const active = isSameRange(preset.range, range);

                    return (
                        <button
                            key={preset.key}
                            type="button"
                            aria-pressed={active}
                            onClick={() => onChange(preset.range)}
                            className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand ${active ? 'bg-brand-soft text-brand-ink' : 'text-ink-muted hover:bg-canvas hover:text-ink'}`}
                        >
                            {preset.label}
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                <label className="flex items-center gap-2">
                    <span>Del</span>
                    <input
                        type="date"
                        className={DATE_INPUT_CLASS}
                        value={range.startDate}
                        onChange={event => event.target.value && onChange(normalizeRangeStart(range, event.target.value))}
                    />
                </label>
                <label className="flex items-center gap-2">
                    <span>al</span>
                    <input
                        type="date"
                        className={DATE_INPUT_CLASS}
                        value={range.endDate}
                        onChange={event => event.target.value && onChange(normalizeRangeEnd(range, event.target.value))}
                    />
                </label>
            </div>
        </div>
    );
}
