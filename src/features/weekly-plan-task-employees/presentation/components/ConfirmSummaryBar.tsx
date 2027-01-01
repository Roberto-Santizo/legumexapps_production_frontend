import { CheckIcon } from "lucide-react";
import { Can, CustomFilledButton } from "@/features/shared/shared";
import { formatSummaryChanges, getPlacedPercentage, type ConfirmSummary } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    summary: ConfirmSummary;
    blockReason: string | null;
    hasChanges: boolean;
    isPending: boolean;
    onConfirm: () => void;
    onReset: () => void;
}

export function ConfirmSummaryBar({ summary, blockReason, hasChanges, isPending, onConfirm, onReset }: Props) {
    const ready = blockReason === null;
    const changes = formatSummaryChanges(summary);

    return (
        <section aria-label="Resumen del personal" className="border-t border-line-strong bg-surface px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
            <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
                <div className="min-w-0 flex-1 basis-full sm:basis-0">
                    <p className="truncate text-sm text-ink-muted">
                        <span className="font-mono text-lg font-semibold tabular-nums text-ink">{summary.finalCount - summary.pendingActivities}</span>
                        {' '}de <span className="font-mono tabular-nums">{summary.finalCount}</span> con actividad
                        {changes && <> · {changes}</>}
                    </p>

                    <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
                        <span className="block h-full rounded-full bg-brand transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${getPlacedPercentage(summary)}%` }} />
                    </span>

                    <p role="status" className={`mt-1 line-clamp-2 text-xs font-medium ${ready ? 'text-brand-ink' : 'text-amber-800'}`}>
                        {blockReason ?? 'Listo para confirmar'}
                    </p>
                </div>

                {hasChanges && (
                    <button
                        type="button"
                        onClick={onReset}
                        disabled={isPending}
                        className="min-h-13 shrink-0 cursor-pointer touch-manipulation rounded-xl px-3 text-sm font-semibold text-ink-muted active:bg-canvas focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Descartar
                    </button>
                )}

                <Can permission="weekly-plan-tasks.execute">
                    <CustomFilledButton
                        type="button"
                        label="Confirmar personal"
                        icon={<CheckIcon className="size-5" aria-hidden="true" />}
                        onClick={onConfirm}
                        disabled={isPending || !ready}
                        isLoading={isPending}
                        className="min-h-13 shrink-0 max-sm:flex-1"
                    />
                </Can>
            </div>
        </section>
    )
}
