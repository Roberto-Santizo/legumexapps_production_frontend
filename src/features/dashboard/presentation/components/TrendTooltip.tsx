import type { TooltipContentProps } from "recharts";
import { PercentValue, TREND_COLORS, formatInteger, formatTrendTooltipDate, type TrendChartDatum } from "@/features/dashboard/dashboard";

type Props = TooltipContentProps & {
    unit: string;
};

export function TrendTooltip({ active, payload, unit }: Props) {
    if (!active || !payload?.length) return null;

    const datum = payload[0].payload as TrendChartDatum;

    return (
        <div className="min-w-44 rounded-xl border border-line bg-surface px-3.5 py-3 text-xs shadow-md">
            <p className="mb-2 font-medium capitalize text-ink">{formatTrendTooltipDate(datum.date)}</p>
            <dl className="space-y-1">
                <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-1.5 text-ink-muted">
                        <span className="size-2 rounded-sm" style={{ backgroundColor: TREND_COLORS.produced }} aria-hidden="true" />
                        Registrado
                    </dt>
                    <dd className="font-semibold text-ink tabular-nums">{formatInteger(datum.produced)} {unit}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-1.5 text-ink-muted">
                        <span className="size-2 rounded-sm" style={{ backgroundColor: TREND_COLORS.planned }} aria-hidden="true" />
                        Planificado
                    </dt>
                    <dd className="font-semibold text-ink tabular-nums">{formatInteger(datum.planned)} {unit}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-line pt-1">
                    <dt className="text-ink-muted">Avance</dt>
                    <dd><PercentValue value={datum.pct} /></dd>
                </div>
            </dl>
        </div>
    );
}
