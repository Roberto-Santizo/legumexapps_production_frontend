import { PlusIcon } from "lucide-react";
import { PerformanceRecordsEmptyState } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { getGrnRecordAccess, GrnRecordOption, type GrnRecordPermissions, type GrnRecordPickerActions, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecords: WeeklyPlanTaskGrnRecord[];
    deletingGrnId: number | null;
    permissions: GrnRecordPermissions;
    actions: GrnRecordPickerActions;
}

export function GrnRecordPicker({ grnRecords, deletingGrnId, permissions, actions }: Props) {
    return (
        <section className="space-y-3" aria-labelledby="grn-picker-title">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h3 id="grn-picker-title" className="text-sm font-semibold text-ink">¿De qué GRN sale el producto?</h3>
                    <p className="text-xs text-ink-muted">Elige un GRN abierto de la tarea o registra el que acaba de ingresar.</p>
                </div>

                {permissions.canExecute && (
                    <button
                        type="button"
                        onClick={actions.onCreate}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-line-strong px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                        <PlusIcon className="size-4" aria-hidden="true" />
                        Nuevo GRN
                    </button>
                )}
            </div>

            {grnRecords.length === 0 ? (
                <PerformanceRecordsEmptyState
                    title="La tarea no tiene GRN"
                    message='Registra el GRN con "Nuevo GRN" para empezar a agregar productos.'
                />
            ) : (
                <ul className="max-h-[22rem] space-y-2 overflow-y-auto pr-1">
                    {grnRecords.map(grnRecord => (
                        <GrnRecordOption
                            key={grnRecord.id}
                            grnRecord={grnRecord}
                            access={getGrnRecordAccess(grnRecord, permissions)}
                            isDeleting={deletingGrnId === grnRecord.id}
                            actions={actions}
                        />
                    ))}
                </ul>
            )}
        </section>
    )
}
