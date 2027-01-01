import { PercentValue, PlanMeter, formatInteger, type PlanMeterTone } from "@/features/dashboard/dashboard";

type Props = {
    produced: number;
    planned: number;
    pct: number | null;
    unit: string;
    format?: (value: number) => string;
    tone?: PlanMeterTone;
};

export function ProgressCell({ produced, planned, pct, unit, format = formatInteger, tone = 'gain' }: Props) {
    return (
        <div className="w-full sm:min-w-44">
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-[13px]">
                <span className="tabular-nums text-ink">
                    {format(produced)}
                    <span className="text-ink-subtle"> / {format(planned)} {unit}</span>
                </span>
                <PercentValue value={pct} kind={tone === 'delay' ? 'elapsed' : 'progress'} className="text-xs" />
            </div>
            <PlanMeter
                produced={produced}
                planned={planned}
                tone={tone}
                label={`${format(produced)} de ${format(planned)} ${unit}`}
            />
        </div>
    );
}
