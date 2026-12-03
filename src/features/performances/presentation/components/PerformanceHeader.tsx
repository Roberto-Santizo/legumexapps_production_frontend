import { StatusTag } from "@/features/shared/shared";
import { formatAcceptedPercentage, formatPerformanceLbs, paymentMethodLabel, PerformanceCoverageChart, type Performance } from "@/features/performances/performances";

type Props = {
    performance: Performance;
}

export function PerformanceHeader({ performance }: Props) {
    return (
        <header className="grid overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <div className="min-w-0">
                        <span className="font-mono text-[12px] font-semibold tracking-wide text-brand">{performance.sku}</span>
                        <h1 className="truncate text-[22px] font-semibold tracking-tight text-ink">{performance.line}</h1>
                    </div>
                    <StatusTag flag={performance.status} />
                </div>
                <dl className="grid grid-cols-3 border-t border-line text-sm [&>div+div]:border-l [&>div+div]:border-line">
                    <div className="flex flex-col justify-center gap-0.5 px-5 py-3.5"><dt className="text-[11px] text-ink-subtle">Rendimiento</dt><dd className="font-mono font-medium tabular-nums text-ink">{formatPerformanceLbs(performance.lbs_performance)}</dd></div>
                    <div className="flex flex-col justify-center gap-0.5 px-5 py-3.5"><dt className="text-[11px] text-ink-subtle">Aceptado</dt><dd className="font-mono font-medium tabular-nums text-ink">{formatAcceptedPercentage(performance.accepted_percentage)}</dd></div>
                    <div className="flex flex-col justify-center gap-0.5 px-5 py-3.5"><dt className="text-[11px] text-ink-subtle">Método de pago</dt><dd className="font-medium text-ink">{paymentMethodLabel(performance.payment_method)}</dd></div>
                </dl>
            </div>
            <div className="flex items-center border-t border-line bg-canvas/50 px-5 py-4 lg:border-l lg:border-t-0 [&_figure]:w-full">
                <PerformanceCoverageChart performance={performance} />
            </div>
        </header>
    )
}
