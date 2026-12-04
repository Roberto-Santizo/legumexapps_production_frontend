import type { TooltipContentProps } from "recharts";
import { WEEK_DAY_BAR_COLOR, formatCount, formatInteger, formatWeekDayTooltip, type WeekDayDatum } from "@/features/dashboard/dashboard";

export function WeekDayTooltip({ active, payload }: TooltipContentProps) {
    if (!active || !payload?.length) return null;

    const datum = payload[0].payload as WeekDayDatum;

    return (
        <div className="min-w-44 rounded-xl border border-line bg-surface px-3.5 py-3 text-xs shadow-md">
            <p className="mb-2 font-medium capitalize text-ink">{formatWeekDayTooltip(datum.date)}</p>
            <dl className="space-y-1">
                <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-1.5 text-ink-muted">
                        <span className="size-2 rounded-sm" style={{ backgroundColor: WEEK_DAY_BAR_COLOR }} aria-hidden="true" />
                        Cajas producidas
                    </dt>
                    <dd className="font-semibold text-ink tabular-nums">{formatInteger(datum.boxes)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-line pt-1">
                    <dt className="text-ink-muted">Finalizadas</dt>
                    <dd className="font-semibold text-ink tabular-nums">{formatCount(datum.tasks, 'tarea', 'tareas')}</dd>
                </div>
            </dl>
        </div>
    );
}
