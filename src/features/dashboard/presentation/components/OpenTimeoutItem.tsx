import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { EMPTY_VALUE, formatHours, formatTimeoutStart, type DashboardOpenTimeout } from "@/features/dashboard/dashboard";

type Props = {
    timeout: DashboardOpenTimeout;
};

export function OpenTimeoutItem({ timeout }: Props) {
    return (
        <li>
            <Link
                to={`/planes-semanales/tareas/${timeout.weekly_plan_task_id}`}
                className="group flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-amber-50/60 focus-visible:bg-amber-50/60 focus-visible:outline-none"
            >
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />

                <div className="min-w-0 flex-1">
                    <p className="truncate text-[13.5px] font-medium text-ink">
                        {timeout.timeout_name ?? 'Tiempo muerto sin motivo'}
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-ink-muted">
                        <span className="font-mono text-[11.5px] text-ink">{timeout.line_code ?? EMPTY_VALUE}</span>
                        {timeout.sku_code && <span className="font-mono text-[11.5px]">· {timeout.sku_code}</span>}
                        <span>· {formatTimeoutStart(timeout.start_date)}</span>
                    </p>
                    {timeout.observation && (
                        <p className="mt-1 line-clamp-2 text-xs text-ink-subtle">{timeout.observation}</p>
                    )}
                </div>

                <div className="flex shrink-0 items-center gap-1">
                    <span className="text-[15px] font-semibold text-amber-800 tabular-nums">{formatHours(timeout.elapsed_hours)}</span>
                    <ArrowUpRight className="size-3.5 text-ink-subtle opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
                </div>
            </Link>
        </li>
    );
}
