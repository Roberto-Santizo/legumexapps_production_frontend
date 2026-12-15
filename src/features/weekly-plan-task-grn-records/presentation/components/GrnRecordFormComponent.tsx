import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { CustomFilledButton, CustomForm, DateFormField, TextAreaFormField, TextFormField } from "@/features/shared/shared";
import { getGeneralFormErrors, PerformanceRecordFormAlert, type PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { defaultGrnRecordForm, GRN_FORM_KEYS, GRN_MAX_LENGTH, GRN_OBSERVATIONS_MAX_LENGTH, GrnBalanceField, validateAppliedRawLbs, type GrnRecordForm } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    formErrors: PerformanceRecordFormErrors | null;
    isPending: boolean;
    onSubmit: (form: GrnRecordForm) => void;
    onCancel: () => void;
}

const POUNDS_RULES = {
    required: 'El campo es obligatorio',
    min: { value: 0, message: 'Debe ser mayor o igual a 0' }
};

export function GrnRecordFormComponent({ formErrors, isPending, onSubmit, onCancel }: Props) {
    const { register, handleSubmit, control, setError, formState: { errors } } = useForm<GrnRecordForm>({ defaultValues: defaultGrnRecordForm() });

    useEffect(() => {
        Object.entries(formErrors?.byField ?? {}).forEach(([key, message]) => setError(key as keyof GrnRecordForm, { message }));
    }, [formErrors, setError]);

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

                <TextFormField<GrnRecordForm>
                    label="Peso en libras al ingreso *"
                    name="intake_lbs"
                    type="number"
                    step="any"
                    min={0}
                    placeholder="0"
                    register={register}
                    validation={POUNDS_RULES}
                    errorMessage={errors.intake_lbs?.message}
                />

                <TextFormField<GrnRecordForm>
                    label="MP aplicada *"
                    name="applied_raw_lbs"
                    type="number"
                    step="any"
                    min={0}
                    placeholder="0"
                    register={register}
                    validation={{ ...POUNDS_RULES, validate: validateAppliedRawLbs, deps: ['intake_lbs'] }}
                    errorMessage={errors.applied_raw_lbs?.message}
                />

                <GrnBalanceField control={control} />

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

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <button
                    type="button"
                    onClick={onCancel}
                    className="cursor-pointer rounded-lg border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-40"
                >
                    Volver
                </button>
                <CustomFilledButton type="submit" label="Registrar GRN y continuar" disabled={isPending} className="flex-1" />
            </div>
        </CustomForm>
    )
}
