import { ChevronRightIcon } from "lucide-react";
import { formatGrnLbs, grnRecordLabel, GrnRecordOptionActions, GrnUsageMeter, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
    isDeleting: boolean;
    onSelect: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onEdit: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onDelete: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
}

export function GrnRecordOption({ grnRecord, isDeleting, onSelect, onEdit, onDelete }: Props) {
    const label = grnRecordLabel(grnRecord);

    return (
        <li
            aria-busy={isDeleting}
            className={`flex items-stretch overflow-hidden rounded-xl border border-line bg-surface transition-[border-color,opacity] hover:border-brand focus-within:border-brand motion-reduce:transition-none ${isDeleting ? 'opacity-60' : ''}`}
        >
            <button
                type="button"
                onClick={() => onSelect(grnRecord)}
                disabled={isDeleting}
                className="group flex min-w-0 flex-1 cursor-pointer items-center gap-4 px-4 py-3.5 text-left transition-colors hover:bg-brand-soft/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand disabled:cursor-wait"
            >
                <div className="min-w-0 flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="font-mono text-base font-semibold tracking-wide text-ink">{label}</p>
                        <p className="font-mono text-xs tabular-nums text-ink-muted">{grnRecord.entry_date ?? '—'} · {grnRecord.start_time}</p>
                    </div>

                    <dl className="grid grid-cols-3 gap-3 text-xs">
                        <div>
                            <dt className="text-ink-subtle">MP aplicada</dt>
                            <dd className="font-mono tabular-nums text-ink">{formatGrnLbs(grnRecord.applied_raw_lbs)}</dd>
                        </div>
                        <div>
                            <dt className="text-ink-subtle">Saldo</dt>
                            <dd className="font-mono tabular-nums text-ink">{formatGrnLbs(grnRecord.grn_balance)}</dd>
                        </div>
                        <div>
                            <dt className="text-ink-subtle">Productos</dt>
                            <dd className="font-mono tabular-nums text-ink">{grnRecord.products.length}</dd>
                        </div>
                    </dl>

                    <GrnUsageMeter grnRecord={grnRecord} />
                </div>

                <ChevronRightIcon className="size-4 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-brand motion-reduce:transition-none" aria-hidden="true" />
            </button>

            <GrnRecordOptionActions
                label={label}
                isDeleting={isDeleting}
                onEdit={() => onEdit(grnRecord)}
                onDelete={() => onDelete(grnRecord)}
            />
        </li>
    )
}
