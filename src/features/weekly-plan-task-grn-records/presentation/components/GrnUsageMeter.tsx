import { formatNumber } from "@/features/shared/shared";
import { availableLbsOfGrn, usedLbsOfGrn, usedPercentOfGrn, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
}

export function GrnUsageMeter({ grnRecord }: Props) {
    const available = availableLbsOfGrn(grnRecord);

    if (available === null) return (
        <p className="font-mono text-[11px] tabular-nums text-ink-subtle">
            Sin MP aplicada · {formatNumber(usedLbsOfGrn(grnRecord))} lbs de peso neto registrado
        </p>
    );

    const percent = usedPercentOfGrn(grnRecord);

    return (
        <div className="space-y-1.5">
            <div
                role="meter"
                aria-label="MP aplicada utilizada"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(percent)}
                className="h-1.5 overflow-hidden rounded-full bg-line"
            >
                <div className="h-full rounded-full bg-brand transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${percent}%` }} />
            </div>
            <p className="flex justify-between gap-3 font-mono text-[11px] tabular-nums text-ink-muted">
                <span>{Math.round(percent)}% utilizado</span>
                <span>{formatNumber(available)} lbs disponibles</span>
            </p>
        </div>
    )
}
