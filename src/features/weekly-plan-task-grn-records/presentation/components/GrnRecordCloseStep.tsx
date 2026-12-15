import { useForm } from "react-hook-form";
import { LockIcon } from "lucide-react";
import { CustomForm, InformationField } from "@/features/shared/shared";
import { getGeneralFormErrors, PerformanceRecordFormAlert, type PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { formatGrnLbs, GRN_FORM_KEYS, grnCloseWarning, GrnClosingFields, GrnFormActions, grnRecordLabel, toGrnRecordForm, useApplyGrnFormErrors, usedLbsOfGrn, type GrnClosingForm, type GrnRecordForm, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
    formErrors: PerformanceRecordFormErrors | null;
    isPending: boolean;
    onSubmit: (form: GrnClosingForm) => void;
    onCancel: () => void;
}

export function GrnRecordCloseStep({ grnRecord, formErrors, isPending, onSubmit, onCancel }: Props) {
    const usedLbs = usedLbsOfGrn(grnRecord);
    const { register, handleSubmit, control, setError, formState: { errors } } = useForm<GrnRecordForm>({ defaultValues: toGrnRecordForm(grnRecord) });

    useApplyGrnFormErrors(formErrors, setError);

    return (
        <div className="space-y-5">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-3 rounded-xl border border-line bg-surface px-5 py-4 sm:grid-cols-4">
                <InformationField label="GRN" value={grnRecordLabel(grnRecord)} mono />
                <InformationField label="Peso ingreso" value={formatGrnLbs(grnRecord.intake_lbs)} mono />
                <InformationField label="Productos" value={String(grnRecord.products.length)} mono />
                <InformationField label="Peso neto" value={formatGrnLbs(usedLbs)} mono />
            </dl>

            <CustomForm onSubmit={handleSubmit(onSubmit)} className="border-none p-0 shadow-none">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <GrnClosingFields register={register} control={control} errors={errors} usedLbs={usedLbs} />
                </div>

                <p className="flex items-start gap-2 text-xs text-ink-muted">
                    <LockIcon className="mt-px size-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
                    {grnCloseWarning()}
                </p>

                <PerformanceRecordFormAlert messages={getGeneralFormErrors(formErrors, GRN_FORM_KEYS)} />

                <GrnFormActions submitLabel="Cerrar GRN" isPending={isPending} onCancel={onCancel} />
            </CustomForm>
        </div>
    )
}
