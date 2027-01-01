import { StatusTag } from "@/features/shared/shared";
import { formatAcceptedPercentage, formatPerformanceLbs, paymentMethodLabel, type Performance } from "@/features/performances/performances";

type Props = {
    performance: Performance;
}

export function PerformanceHeader({ performance }: Props) {
    return (
        <header className="overflow-hidden rounded-xl border border-line bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                    <span className="font-mono text-[12px] font-semibold tracking-wide text-brand">{performance.sku}</span>
                    <h1 className="truncate text-[22px] font-semibold tracking-tight text-ink">{performance.line}</h1>
                </div>
                <StatusTag flag={performance.status} />
            </div>
            <dl className="grid grid-cols-3 border-t border-line text-sm [&>div+div]:border-l [&>div+div]:border-line">
                <div className="flex flex-col justify-center gap-0.5 px-3 py-3.5 sm:px-5"><dt className="text-[11px] text-ink-subtle">Rendimiento</dt><dd className="font-mono font-medium tabular-nums text-ink">{formatPerformanceLbs(performance.lbs_performance)}</dd></div>
                <div className="flex flex-col justify-center gap-0.5 px-3 py-3.5 sm:px-5"><dt className="text-[11px] text-ink-subtle">Aceptado</dt><dd className="font-mono font-medium tabular-nums text-ink">{formatAcceptedPercentage(performance.accepted_percentage)}</dd></div>
                <div className="flex flex-col justify-center gap-0.5 px-3 py-3.5 sm:px-5"><dt className="text-[11px] text-ink-subtle">Método de pago</dt><dd className="font-medium text-ink">{paymentMethodLabel(performance.payment_method)}</dd></div>
            </dl>
        </header>
    )
}
