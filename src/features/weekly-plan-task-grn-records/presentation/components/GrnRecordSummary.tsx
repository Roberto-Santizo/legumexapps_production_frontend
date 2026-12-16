import { grnRecordLabel, GrnUsageMeter, grnWeightCaption, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
    onChange: () => void;
}

export function GrnRecordSummary({ grnRecord, onChange }: Props) {
    return (
        <div className="space-y-3 rounded-xl border border-line bg-surface px-5 py-4">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">
                        {grnRecord.is_closed ? 'Producto del GRN · cerrado' : 'Producto del GRN'}
                    </p>
                    <p className="mt-0.5 font-mono text-base font-semibold tracking-wide text-ink">{grnRecordLabel(grnRecord)}</p>
                    <p className="font-mono text-xs tabular-nums text-ink-muted">
                        {grnRecord.entry_date ?? '—'} · {grnWeightCaption(grnRecord)}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onChange}
                    className="shrink-0 cursor-pointer rounded-md px-2 py-1 text-sm font-medium text-brand transition-colors hover:bg-brand-soft hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                    Cambiar GRN
                </button>
            </div>

            <GrnUsageMeter grnRecord={grnRecord} />
        </div>
    )
}
