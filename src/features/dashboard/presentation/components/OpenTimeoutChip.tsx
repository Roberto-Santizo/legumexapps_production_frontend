import { formatHours, type DashboardTaskOpenTimeout } from "@/features/dashboard/dashboard";

type Props = {
    timeout: DashboardTaskOpenTimeout | null;
};

export function OpenTimeoutChip({ timeout }: Props) {
    if (!timeout) {
        return (
            <span className="inline-flex items-center gap-1.5 text-xs text-brand-ink">
                <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                En marcha
            </span>
        );
    }

    return (
        <div className="inline-flex max-w-56 flex-col rounded-lg bg-amber-50 px-2.5 py-1.5 ring-1 ring-inset ring-amber-200">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                <span className="relative flex size-1.5 shrink-0">
                    <span className="absolute inline-flex size-full rounded-full bg-amber-500 opacity-60 motion-safe:animate-ping" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-amber-500" />
                </span>
                <span className="truncate">{timeout.timeout_name ?? 'Paro sin motivo'}</span>
            </span>
            <span className="mt-0.5 text-[11px] tabular-nums text-amber-700">
                {formatHours(timeout.elapsed_hours)}{timeout.start_date && ` · desde ${timeout.start_date}`}
            </span>
        </div>
    );
}
