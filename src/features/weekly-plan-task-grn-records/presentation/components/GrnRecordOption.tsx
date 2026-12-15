import { ChevronRightIcon } from "lucide-react";
import { formatNumber } from "@/features/shared/shared";
import { GrnUsageMeter, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
    onSelect: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
}

export function GrnRecordOption({ grnRecord, onSelect }: Props) {
    const productsCount = grnRecord.products.length;

    return (
        <li>
            <button
                type="button"
                onClick={() => onSelect(grnRecord)}
                className="group flex w-full cursor-pointer items-center gap-4 rounded-xl border border-line bg-surface px-4 py-3.5 text-left transition-colors hover:border-brand hover:bg-brand-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
                <div className="min-w-0 flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="font-mono text-base font-semibold tracking-wide text-ink">GRN {grnRecord.grn}</p>
                        <p className="font-mono text-xs tabular-nums text-ink-muted">{grnRecord.entry_date} · {grnRecord.start_time}</p>
                    </div>

                    <dl className="grid grid-cols-3 gap-3 text-xs">
                        <div>
                            <dt className="text-ink-subtle">MP aplicada</dt>
                            <dd className="font-mono tabular-nums text-ink">{formatNumber(grnRecord.applied_raw_lbs)} lbs</dd>
                        </div>
                        <div>
                            <dt className="text-ink-subtle">Saldo</dt>
                            <dd className="font-mono tabular-nums text-ink">{grnRecord.grn_balance === null ? '—' : `${formatNumber(grnRecord.grn_balance)} lbs`}</dd>
                        </div>
                        <div>
                            <dt className="text-ink-subtle">Productos</dt>
                            <dd className="font-mono tabular-nums text-ink">{productsCount}</dd>
                        </div>
                    </dl>

                    <GrnUsageMeter grnRecord={grnRecord} />
                </div>

                <ChevronRightIcon className="size-4 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-brand motion-reduce:transition-none" aria-hidden="true" />
            </button>
        </li>
    )
}
