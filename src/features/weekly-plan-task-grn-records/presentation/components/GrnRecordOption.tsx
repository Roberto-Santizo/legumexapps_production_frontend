import { ChevronRightIcon, LockIcon } from "lucide-react";
import { grnLockedReason, grnRecordLabel, GrnRecordOptionActions, grnRecordStats, GrnRecordStateBar, GrnUsageMeter, type GrnRecordAccess, type GrnRecordPickerActions, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
    access: GrnRecordAccess;
    isDeleting: boolean;
    actions: GrnRecordPickerActions;
}

export function GrnRecordOption({ grnRecord, access, isDeleting, actions }: Props) {
    const label = grnRecordLabel(grnRecord);
    const TrailingIcon = access.canWrite ? ChevronRightIcon : LockIcon;

    return (
        <li
            aria-busy={isDeleting}
            className={`overflow-hidden rounded-xl border border-line bg-surface transition-[border-color,opacity] motion-reduce:transition-none ${access.canWrite ? 'hover:border-brand focus-within:border-brand' : ''} ${isDeleting ? 'opacity-60' : ''}`}
        >
            <div className="flex items-stretch">
                <button
                    type="button"
                    onClick={() => actions.onSelect(grnRecord)}
                    disabled={isDeleting || !access.canWrite}
                    title={access.canWrite ? undefined : grnLockedReason(grnRecord)}
                    className={`group flex min-w-0 flex-1 cursor-pointer items-center gap-4 px-4 py-3.5 text-left transition-colors enabled:hover:bg-brand-soft/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand ${isDeleting ? 'disabled:cursor-wait' : 'disabled:cursor-not-allowed'}`}
                >
                    <div className="min-w-0 flex-1 space-y-2.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <p className="font-mono text-base font-semibold tracking-wide text-ink">{label}</p>
                            <p className="font-mono text-xs tabular-nums text-ink-muted">{grnRecord.entry_date ?? '—'} · {grnRecord.start_time}</p>
                        </div>

                        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 text-xs">
                            {grnRecordStats(grnRecord).map(stat => (
                                <div key={stat.label}>
                                    <dt className="text-ink-subtle">{stat.label}</dt>
                                    <dd className="font-mono tabular-nums text-ink">{stat.value}</dd>
                                </div>
                            ))}
                        </dl>

                        {grnRecord.is_closed && <GrnUsageMeter grnRecord={grnRecord} />}
                    </div>

                    <TrailingIcon className="size-4 shrink-0 text-ink-subtle transition-transform group-enabled:group-hover:translate-x-0.5 group-enabled:group-hover:text-brand motion-reduce:transition-none" aria-hidden="true" />
                </button>

                {access.canWrite && (
                    <GrnRecordOptionActions
                        label={label}
                        isDeleting={isDeleting}
                        onEdit={() => actions.onEdit(grnRecord)}
                        onDelete={() => actions.onDelete(grnRecord)}
                    />
                )}
            </div>

            <GrnRecordStateBar
                grnRecord={grnRecord}
                canClose={access.canClose}
                disabled={isDeleting}
                onClose={() => actions.onClose(grnRecord)}
            />
        </li>
    )
}
