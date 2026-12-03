import { DashboardRangePicker, formatRangeLabel, getDashboardRangeError, getRangeDays, type DashboardRange } from "@/features/dashboard/dashboard";

type Props = {
    range: DashboardRange;
    onChange: (range: DashboardRange) => void;
};

export function DashboardHeader({ range, onChange }: Props) {
    const rangeError = getDashboardRangeError(range);
    const days = rangeError ? 0 : getRangeDays(range);

    return (
        <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">Operación de planta</p>
                <h1 className="mt-1 text-[26px] font-semibold tracking-tight text-ink">
                    {rangeError ? 'Dashboard' : formatRangeLabel(range)}
                </h1>
                <p className="mt-1 text-sm text-ink-muted">
                    {rangeError
                        ? <span className="text-red-600" role="alert">{rangeError}</span>
                        : `Producción planificada contra registrada · ${days === 1 ? '1 día' : `${days} días`} de operación`}
                </p>
            </div>

            <DashboardRangePicker range={range} onChange={onChange} />
        </header>
    );
}
