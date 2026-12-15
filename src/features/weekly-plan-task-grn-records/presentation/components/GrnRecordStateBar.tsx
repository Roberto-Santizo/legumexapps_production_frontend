import { LockIcon } from "lucide-react";
import { grnClosedCaption, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
    canClose: boolean;
    disabled: boolean;
    onClose: () => void;
}

export function GrnRecordStateBar({ grnRecord, canClose, disabled, onClose }: Props) {
    if (grnRecord.is_closed) return (
        <p className="flex items-center gap-2 border-t border-line bg-canvas px-4 py-2 text-xs text-ink-muted">
            <LockIcon className="size-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
            <span className="truncate" title={grnClosedCaption(grnRecord)}>{grnClosedCaption(grnRecord)}</span>
        </p>
    );

    return (
        <div className="flex min-h-10 items-center justify-between gap-3 border-t border-dashed border-line px-4 py-1">
            <p className="flex items-center gap-2 text-xs text-ink-muted">
                <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                Abierto · pendiente de cierre
            </p>

            {canClose && (
                <button
                    type="button"
                    onClick={onClose}
                    disabled={disabled}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-brand transition-colors hover:bg-brand-soft hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <LockIcon className="size-3.5" aria-hidden="true" />
                    Cerrar GRN
                </button>
            )}
        </div>
    )
}
