import { grnRecordAuthorCaption, GrnRecordDetailStats, grnRecordLabel, GrnRecordStatusTag, GrnYieldMeter, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
}

export function GrnRecordDetail({ grnRecord }: Props) {
    return (
        <li className="space-y-4 px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <div className="flex min-w-0 items-center gap-2.5">
                    <p className="truncate font-mono text-base font-semibold tracking-wide text-ink">{grnRecordLabel(grnRecord)}</p>
                    <GrnRecordStatusTag closed={grnRecord.is_closed} />
                </div>

                <p className="font-mono text-xs tabular-nums text-ink-muted">{grnRecord.entry_date ?? '—'} · {grnRecord.start_time}</p>
            </div>

            <GrnRecordDetailStats grnRecord={grnRecord} />

            <GrnYieldMeter grnRecord={grnRecord} />

            <div className="space-y-1.5 border-t border-dashed border-line pt-3">
                {grnRecord.observations && (
                    <p className="text-sm leading-relaxed whitespace-pre-line text-ink">{grnRecord.observations}</p>
                )}
                <p className="text-[11px] text-ink-subtle">{grnRecordAuthorCaption(grnRecord)}</p>
            </div>
        </li>
    )
}
