import { formatGrnLbs, grnYieldPendingCaption, grnYieldSegments, grnYieldSegmentTone, usedLbsOfGrn, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
}

export function GrnYieldMeter({ grnRecord }: Props) {
    const segments = grnYieldSegments(grnRecord);

    if (!segments) return (
        <p className="rounded-lg border border-dashed border-line-strong px-3 py-2 text-xs text-ink-muted">
            <span className="font-mono tabular-nums text-ink">{formatGrnLbs(usedLbsOfGrn(grnRecord))}</span> de peso neto registrado. {grnYieldPendingCaption(grnRecord)}
        </p>
    );

    return (
        <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">Rendimiento sobre MP aplicada</p>

            <div className="flex h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
                {segments.map(segment => (
                    <span key={segment.key} className={`h-full ${grnYieldSegmentTone(segment.key)}`} style={{ width: `${segment.percent}%` }} />
                ))}
            </div>

            <dl className="flex flex-wrap gap-x-5 gap-y-1 text-xs">
                {segments.map(segment => (
                    <div key={segment.key} className="flex items-center gap-1.5">
                        <span className={`size-2 shrink-0 rounded-full ${grnYieldSegmentTone(segment.key)}`} aria-hidden="true" />
                        <dt className="text-ink-muted">{segment.label}</dt>
                        <dd className="font-mono tabular-nums text-ink">{segment.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    )
}
