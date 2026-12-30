import { DateFormField } from "@/features/shared/shared";
import { validateTimeoutEndAfterStart, validateTimeoutNotFuture, type WeeklyPlanTaskTimeoutUpdateForm } from "@/features/weekly-plan-task-timeouts/weekly-plan-task-timeouts";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

type Props = {
    register: UseFormRegister<WeeklyPlanTaskTimeoutUpdateForm>;
    errors: FieldErrors<WeeklyPlanTaskTimeoutUpdateForm>;
    isOpen: boolean;
}

export function WeeklyPlanTaskTimeoutDateFields({ register, errors, isOpen }: Props) {
    return (
        <div className="space-y-2">
            <div className="grid gap-4 sm:grid-cols-2">
                <DateFormField<WeeklyPlanTaskTimeoutUpdateForm>
                    name="start_date"
                    label="Inicio"
                    type="datetime-local"
                    register={register}
                    validation={{
                        required: 'La fecha de inicio es obligatoria',
                        validate: (value) => validateTimeoutNotFuture(value as string),
                        deps: ['end_date']
                    }}
                    errorMessage={errors.start_date?.message}
                />

                <DateFormField<WeeklyPlanTaskTimeoutUpdateForm>
                    name="end_date"
                    label="Fin"
                    type="datetime-local"
                    register={register}
                    validation={{
                        required: isOpen ? false : 'La fecha de fin es obligatoria',
                        validate: {
                            notFuture: (value) => validateTimeoutNotFuture(value as string | null),
                            afterStart: (value, form) => validateTimeoutEndAfterStart(value as string | null, form)
                        }
                    }}
                    errorMessage={errors.end_date?.message}
                />
            </div>

            <p className="text-xs text-ink-subtle">
                {isOpen
                    ? 'Si indicas la hora de fin, el tiempo muerto se cierra al guardar.'
                    : 'La duración se recalcula al guardar.'}
            </p>
        </div>
    )
}
