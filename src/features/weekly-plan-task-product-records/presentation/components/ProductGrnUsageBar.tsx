import { formatPercent } from "@/features/weekly-plan-task-lot-records/weekly-plan-task-lot-records";
import { describeGrnRemaining, describeGrnUsageSegments, productUsageSegmentTone, type ProductGrnUsage } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    usage: ProductGrnUsage;
}

export function ProductGrnUsageBar({ usage }: Props) {
    return (
        <div className="space-y-2 border-t border-line pt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs">
                <span className="text-ink-muted">MP aplicada del GRN</span>
                <span className={`font-mono tabular-nums ${usage.exceeds ? 'font-semibold text-[#a3402f]' : 'text-ink'}`}>
                    {describeGrnRemaining(usage)}
                </span>
            </div>

            <div role="img" aria-label={describeGrnUsageSegments(usage)} className="flex h-2 w-full overflow-hidden rounded-full bg-line">
                {usage.segments.map(segment => (
                    <span
                        key={segment.key}
                        className={`h-full transition-[width] duration-300 ease-out motion-reduce:transition-none ${productUsageSegmentTone(segment, usage.exceeds).bar}`}
                        style={{ width: `${segment.percent}%` }}
                    />
                ))}
            </div>

            <ul className="flex flex-wrap gap-x-4 gap-y-1" aria-hidden="true">
                {usage.segments.map(segment => (
                    <li key={segment.key} className="flex items-center gap-1.5 text-xs text-ink-muted">
                        <span className={`size-2 rounded-full ${productUsageSegmentTone(segment, usage.exceeds).dot}`} />
                        {segment.label}
                        <span className="font-mono tabular-nums text-ink">{formatPercent(segment.percent)}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}
