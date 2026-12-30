import { SelectFormField, TextAreaFormField, usePermissions } from "@/features/shared/shared";
import { timeoutOptions, timeoutProvider } from "@/features/timeouts/timeouts";
import { toNullableText, type WeeklyPlanTaskTimeoutForm } from "@/features/weekly-plan-task-timeouts/weekly-plan-task-timeouts";
import { useQuery } from "@tanstack/react-query";
import type { Control, Path, UseFormRegister } from "react-hook-form";

type Props<T extends WeeklyPlanTaskTimeoutForm> = {
    register: UseFormRegister<T>;
    errors: Partial<Record<keyof WeeklyPlanTaskTimeoutForm, { message?: string }>>;
    control: Control<T>;
}

export function WeeklyPlanTaskTimeoutFormComponent<T extends WeeklyPlanTaskTimeoutForm>({ register, errors, control }: Props<T>) {
    const { hasPermission } = usePermissions();

    const { data, isLoading } = useQuery({
        queryKey: ['getTimeouts'],
        queryFn: () => timeoutProvider.getTimeouts('', ''),
        enabled: hasPermission('timeouts.view')
    });

    if (isLoading) return (
        <div className="h-32 animate-pulse rounded-xl bg-canvas motion-reduce:animate-none" />
    )

    return (
        <>
            <SelectFormField<T>
                name={"timeout_id" as Path<T>}
                label="Tipo de tiempo muerto"
                control={control}
                validation={{ required: 'El tipo de tiempo muerto es obligatorio' }}
                options={timeoutOptions(data?.data ?? [])}
                requiredPermission="timeouts.view"
                errorMessage={errors.timeout_id?.message}
            />

            <TextAreaFormField<T>
                label="Observación"
                name={"observation" as Path<T>}
                placeholder="Opcional. Ej. Se trabó la banda transportadora"
                register={register}
                validation={{
                    setValueAs: toNullableText,
                    validate: (value) => value === null || String(value).length <= 500 || 'La observación no puede superar los 500 caracteres'
                }}
                errorMessage={errors.observation?.message}
            />
        </>
    )
}
