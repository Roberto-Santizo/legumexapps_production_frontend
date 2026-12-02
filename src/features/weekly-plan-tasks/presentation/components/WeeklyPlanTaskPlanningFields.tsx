import { DateFormField, SelectFormField, TextFormField, usePermissions } from "@/features/shared/shared";
import { peformancesOptions, performanceProvider } from "@/features/performances/performances";
import { useQuery } from "@tanstack/react-query";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import type { WeeklyPlanTaskUpdateForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    register: UseFormRegister<WeeklyPlanTaskUpdateForm>;
    errors: FieldErrors<WeeklyPlanTaskUpdateForm>;
    control: Control<WeeklyPlanTaskUpdateForm>;
}

export function WeeklyPlanTaskPlanningFields({ register, errors, control }: Props) {
    const { hasPermission } = usePermissions();
    const canListPerformances = hasPermission('performances.view');

    const { data: performancesData } = useQuery({
        queryKey: ['getPerformances'],
        queryFn: () => performanceProvider.getPerformances('', ''),
        enabled: canListPerformances
    });

    if (performancesData || !canListPerformances) return (
        <>
            <SelectFormField<WeeklyPlanTaskUpdateForm>
                name="line_sku_id"
                label="SKU"
                control={control}
                validation={{ required: 'El campo es requerido' }}
                options={peformancesOptions(performancesData?.data ?? [])}
                requiredPermission="performances.view"
                errorMessage={errors.line_sku_id?.message}
            />

            <TextFormField<WeeklyPlanTaskUpdateForm>
                name="destination"
                label="Destino"
                placeholder="Destino"
                register={register}
                type="text"
                validation={{ required: 'El campo es requerido' }}
                errorMessage={errors.destination?.message}
            />

            <TextFormField<WeeklyPlanTaskUpdateForm>
                name="boxes"
                label="Cajas"
                placeholder="Cantidad de cajas"
                register={register}
                type="number"
                validation={{ required: 'El campo es requerido', valueAsNumber: true }}
                errorMessage={errors.boxes?.message}
            />

            <DateFormField<WeeklyPlanTaskUpdateForm>
                name="operation_date"
                label="Fecha de Operación"
                register={register}
                validation={{}}
                errorMessage={errors.operation_date?.message}
            />
        </>
    )
}
