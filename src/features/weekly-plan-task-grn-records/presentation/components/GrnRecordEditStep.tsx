import { LockIcon } from "lucide-react";
import { InformationField } from "@/features/shared/shared";
import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { formatGrnLbs, grnClosedCaption, GrnRecordFormComponent, toGrnRecordForm, usedLbsOfGrn, type GrnRecordForm, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
    formErrors: PerformanceRecordFormErrors | null;
    isPending: boolean;
    onSubmit: (form: GrnRecordForm) => void;
    onCancel: () => void;
}

export function GrnRecordEditStep({ grnRecord, formErrors, isPending, onSubmit, onCancel }: Props) {
    const usedLbs = usedLbsOfGrn(grnRecord);

    return (
        <div className="space-y-5">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-3 rounded-xl border border-line bg-surface px-5 py-4 sm:grid-cols-4">
                <InformationField label="Registró" value={grnRecord.user_name} />
                <InformationField label="Hora inicio" value={grnRecord.start_time} mono />
                <InformationField label="Productos" value={String(grnRecord.products.length)} mono />
                <InformationField label="Peso neto" value={formatGrnLbs(usedLbs)} mono />
            </dl>

            {grnRecord.is_closed && (
                <p className="flex items-start gap-2 rounded-lg border border-line bg-canvas px-4 py-3 text-xs text-ink-muted">
                    <LockIcon className="mt-px size-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
                    <span>
                        <span className="font-medium text-ink">{grnClosedCaption(grnRecord)}.</span>{' '}
                        Al guardar se recalculan el saldo, la recuperación y el rechazo.
                    </span>
                </p>
            )}

            <GrnRecordFormComponent
                defaultValues={toGrnRecordForm(grnRecord)}
                withClosing={grnRecord.is_closed}
                usedLbs={usedLbs}
                submitLabel="Guardar cambios"
                formErrors={formErrors}
                isPending={isPending}
                onSubmit={onSubmit}
                onCancel={onCancel}
            />
        </div>
    )
}
