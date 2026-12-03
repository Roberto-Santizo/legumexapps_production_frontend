import { PercentValue, PlanMeter, formatInteger } from "@/features/dashboard/dashboard";

type Props = {
    produced: number;
    planned: number;
    pct: number | null;
    unit: string;
};

export function ProgressCell({ produced, planned, pct, unit }: Props) {
    return (
        <div className="min-w-44">
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-[13px]">
                <span className="tabular-nums text-ink">
                    {formatInteger(produced)}
                    <span className="text-ink-subtle"> / {formatInteger(planned)}</span>
                </span>
                <PercentValue value={pct} className="text-xs" />
            </div>
            <PlanMeter produced={produced} planned={planned} label={`${formatInteger(produced)} de ${formatInteger(planned)} ${unit}`} />
        </div>
    );
}
