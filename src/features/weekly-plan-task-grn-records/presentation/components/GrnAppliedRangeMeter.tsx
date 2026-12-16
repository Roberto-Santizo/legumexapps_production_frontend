import type { GrnAppliedRange } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    range: GrnAppliedRange;
    description: string;
}

export function GrnAppliedRangeMeter({ range, description }: Props) {
    return (
        <div className="space-y-2">
            <div className="relative h-2 w-full rounded-full bg-line" aria-hidden="true">
                {range.appliedPercent !== null && (
                    <span
                        className={`absolute inset-y-0 left-0 rounded-full transition-[width,background-color] duration-300 ease-out motion-reduce:transition-none ${range.outOfRange ? 'bg-[#a3402f]' : 'bg-brand'}`}
                        style={{ width: `${range.appliedPercent}%` }}
                    />
                )}

                <span
                    className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-ink"
                    style={{ left: `${range.usedPercent}%` }}
                />
            </div>

            <p className="text-xs text-ink-muted">{description}</p>
        </div>
    )
}
