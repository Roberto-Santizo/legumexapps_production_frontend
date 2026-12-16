import { useForm } from "react-hook-form";
import { CustomForm, DateFormField, TextAreaFormField, TextFormField } from "@/features/shared/shared";
import { getGeneralFormErrors, PerformanceRecordFormAlert, type PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { GRN_FORM_KEYS, GRN_MAX_LENGTH, GRN_MIN_POUNDS_RULE, GRN_OBSERVATIONS_MAX_LENGTH, GrnClosingFields, GrnFormActions, useApplyGrnFormErrors, type GrnRecordForm } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    defaultValues: GrnRecordForm;
    withClosing?: boolean;
    usedLbs?: number;
    submitLabel: string;
    formErrors: PerformanceRecordFormErrors | null;
    isPending: boolean;
    onSubmit: (form: GrnRecordForm) => void;
    onCancel: () => void;
}

export function GrnRecordFormComponent({ defaultValues, withClosing = false, usedLbs = 0, submitLabel, formErrors, isPending, onSubmit, onCancel }: Props) {
    const { register, handleSubmit, control, setError, formState: { errors } } = useForm<GrnRecordForm>({ defaultValues });

    useApplyGrnFormErrors(formErrors, setError);

    return (
        <CustomForm onSubmit={handleSubmit(onSubmit)} className="border-none p-0 shadow-none">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <DateFormField<GrnRecordForm>
                    label="Fecha de ingreso *"
                    name="entry_date"
                    register={register}
                    validation={{ required: 'La fecha de ingreso es obligatoria' }}
                    errorMessage={errors.entry_date?.message}
                />

                <TextFormField<GrnRecordForm>
                    label="GRN *"
                    name="grn"
                    type="text"
                    placeholder="Ej. 80592"
                    register={register}
                    validation={{
                        required: 'El GRN es obligatorio',
                        validate: (value) => value.trim() !== '' || 'El GRN es obligatorio',
                        maxLength: { value: GRN_MAX_LENGTH, message: `El GRN no debe exceder ${GRN_MAX_LENGTH} caracteres` }
                    }}
                    errorMessage={errors.grn?.message}
                />

                <div className="sm:col-span-2">
                    <TextFormField<GrnRecordForm>
                        label="Peso en libras al ingreso *"
                        name="intake_lbs"
                        type="number"
                        step="any"
                        min={0}
                        placeholder="0"
                        register={register}
                        validation={{
                            required: 'El peso de ingreso es obligatorio',
                            min: GRN_MIN_POUNDS_RULE,
                            deps: withClosing ? ['applied_raw_lbs'] : undefined
                        }}
                        errorMessage={errors.intake_lbs?.message}
                    />
                </div>

                {withClosing && (
                    <GrnClosingFields register={register} control={control} errors={errors} usedLbs={usedLbs} />
                )}

                <div className="sm:col-span-2">
                    <TextAreaFormField<GrnRecordForm>
                        label="Observaciones"
                        name="observations"
                        placeholder="Opcional"
                        register={register}
                        validation={{ maxLength: { value: GRN_OBSERVATIONS_MAX_LENGTH, message: `Las observaciones no deben exceder ${GRN_OBSERVATIONS_MAX_LENGTH} caracteres` } }}
                        errorMessage={errors.observations?.message}
                    />
                </div>
            </div>

            <p className="text-xs text-ink-muted">Los campos con * son obligatorios.</p>

            <PerformanceRecordFormAlert messages={getGeneralFormErrors(formErrors, GRN_FORM_KEYS)} />

            <GrnFormActions submitLabel={submitLabel} isPending={isPending} onCancel={onCancel} />
        </CustomForm>
    )
}
