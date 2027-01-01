import { CURRENT_WEEK_VALUE, WeekStepButton, getAdjacentWeek, useDashboardWeekOptions } from "@/features/dashboard/dashboard";

type Props = {
    value: string;
    isCurrentWeek: boolean;
    onChange: (weeklyPlanId: string) => void;
};

export function DashboardWeekPicker({ value, isCurrentWeek, onChange }: Props) {
    const { canList, options } = useDashboardWeekOptions();

    if (!canList) return null;

    const hasValue = options.some(option => option.value === value);
    const previous = getAdjacentWeek(options, value, 'previous');
    const next = getAdjacentWeek(options, value, 'next');

    return (
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            {!isCurrentWeek && (
                <button
                    type="button"
                    onClick={() => onChange(CURRENT_WEEK_VALUE)}
                    className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-brand-ink transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand"
                >
                    Ir a la semana actual
                </button>
            )}

            <div className="flex items-center min-w-0 max-w-full gap-1 rounded-xl border border-line bg-surface p-1 max-sm:w-full shadow-sm">
                <WeekStepButton step="previous" disabled={!previous} onClick={() => previous && onChange(previous.value)} />
                <select
                    aria-label="Semana del plan"
                    value={hasValue ? value : ''}
                    onChange={event => onChange(event.target.value)}
                    className="min-w-0 rounded-lg bg-transparent max-sm:flex-1 px-2 py-1 text-[13px] font-medium tabular-nums text-ink transition-colors hover:bg-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                >
                    {!hasValue && <option value="" disabled>Selecciona una semana</option>}
                    {options.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                </select>
                <WeekStepButton step="next" disabled={!next} onClick={() => next && onChange(next.value)} />
            </div>
        </div>
    );
}
