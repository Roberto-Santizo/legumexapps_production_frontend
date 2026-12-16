import { grnRecordDetailStats, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
}

export function GrnRecordDetailStats({ grnRecord }: Props) {
    return (
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
            {grnRecordDetailStats(grnRecord).map(stat => (
                <div key={stat.label} className="space-y-0.5">
                    <dt className="text-[11px] text-ink-subtle">{stat.label}</dt>
                    <dd className="font-mono text-sm tabular-nums text-ink">{stat.value}</dd>
                </div>
            ))}
        </dl>
    )
}
