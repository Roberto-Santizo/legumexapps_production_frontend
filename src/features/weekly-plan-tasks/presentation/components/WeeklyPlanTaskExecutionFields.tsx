import { DateFormField, TextFormField } from "@/features/shared/shared";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { toNullableNumber, type WeeklyPlanTaskUpdateForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    register: UseFormRegister<WeeklyPlanTaskUpdateForm>;
    errors: FieldErrors<WeeklyPlanTaskUpdateForm>;
}

export function WeeklyPlanTaskExecutionFields({ register, errors }: Props) {
    return (
        <>
            <TextFormField<WeeklyPlanTaskUpdateForm>
                name="produced_boxes"
                label="Cajas Producidas"
                placeholder="Cantidad de cajas producidas"
                register={register}
                type="number"
                validation={{ valueAsNumber: true }}
                errorMessage={errors.produced_boxes?.message}
            />

            <TextFormField<WeeklyPlanTaskUpdateForm>
                name="pallets"
                label="Pallets"
                placeholder="Cantidad de pallets"
                register={register}
                type="number"
                validation={{ required: 'El campo es requerido', valueAsNumber: true }}
                errorMessage={errors.pallets?.message}
            />

            <TextFormField<WeeklyPlanTaskUpdateForm>
                name="produced_pallets"
                label="Pallets Producidos"
                placeholder="Cantidad de pallets producidos"
                register={register}
                type="number"
                validation={{ valueAsNumber: true }}
                errorMessage={errors.produced_pallets?.message}
            />

            <TextFormField<WeeklyPlanTaskUpdateForm>
                name="hours"
                label="Horas"
                placeholder="Cantidad de horas"
                register={register}
                type="number"
                validation={{ required: 'El campo es requerido', valueAsNumber: true }}
                errorMessage={errors.hours?.message}
            />

            <TextFormField<WeeklyPlanTaskUpdateForm>
                name="weighed_pounds"
                label="Libras Pesadas"
                placeholder="Cantidad de libras pesadas"
                register={register}
                type="number"
                validation={{ }}
                errorMessage={errors.weighed_pounds?.message}
            />

            <TextFormField<WeeklyPlanTaskUpdateForm>
                name="waste_pounds"
                label="Libras de Desecho"
                placeholder="Cantidad de libras de desecho"
                register={register}
                type="number"
                validation={{
                    setValueAs: toNullableNumber,
                    min: { value: 0, message: 'Las libras de desecho no pueden ser negativas' }
                }}
                errorMessage={errors.waste_pounds?.message}
            />

            <DateFormField<WeeklyPlanTaskUpdateForm>
                name="start_date"
                label="Fecha y Hora de Inicio"
                type="datetime-local"
                register={register}
                validation={{}}
                errorMessage={errors.start_date?.message}
            />

            <DateFormField<WeeklyPlanTaskUpdateForm>
                name="end_date"
                label="Fecha y Hora de Fin"
                type="datetime-local"
                register={register}
                validation={{}}
                errorMessage={errors.end_date?.message}
            />
        </>
    )
}
