import { PercentValue, PlanMeter, formatInteger } from "@/features/dashboard/dashboard";

type Props = {
    label: string;
    unit: string;
    produced: number;
    planned: number;
    pct: number | null;
};

export function ProductionMeterBlock({ label, unit, produced, planned, pct }: Props) {
    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-medium text-ink-muted">{label}</p>
                <PercentValue value={pct} className="text-sm" />
            </div>

            <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-[44px] font-semibold leading-none tracking-tight text-ink tabular-nums">
                    {formatInteger(produced)}
                </span>
                <span className="text-sm text-ink-muted tabular-nums">
                    de {formatInteger(planned)} {unit}
                </span>
            </p>

            <PlanMeter
                size="lg"
                produced={produced}
                planned={planned}
                label={`${formatInteger(produced)} de ${formatInteger(planned)} ${unit}`}
            />
        </div>
    );
}
