import { TextFormField } from "@/features/shared/shared";
import type { WeeklyPlanTaskEndForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

type Props = {
    register: UseFormRegister<WeeklyPlanTaskEndForm>;
    errors: FieldErrors<WeeklyPlanTaskEndForm>;
    wasteRequired: boolean;
}

export function EndTaskFormComponent({ register, errors, wasteRequired }: Props) {
    return (
        <>
            <TextFormField<WeeklyPlanTaskEndForm>
                label={wasteRequired ? 'Libras de desecho' : 'Libras de desecho (opcional)'}
                name="waste_pounds"
                type="number"
                placeholder={wasteRequired ? 'Ej. 12.5, o 0 si no hubo desecho' : 'Ej. 12.5'}
                register={register}
                validation={{
                    required: wasteRequired && 'Las libras de desecho son obligatorias',
                    valueAsNumber: true,
                    validate: {
                        positive: (value) => !(Number(value) < 0) || 'Las libras de desecho no pueden ser negativas'
                    }
                }}
                errorMessage={errors.waste_pounds?.message}
            />
        </>
    )
}
