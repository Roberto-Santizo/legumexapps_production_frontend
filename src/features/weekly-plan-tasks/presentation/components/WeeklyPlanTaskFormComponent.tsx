import type { ReactNode } from "react";
import { DateFormField, TextFormField } from "@/features/shared/shared";
import { PerformanceSelectFormField } from "@/features/performances/performances";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import type { WeeklyPlanTaskCreateForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    register: UseFormRegister<WeeklyPlanTaskCreateForm>;
    errors: FieldErrors<WeeklyPlanTaskCreateForm>;
    control: Control<WeeklyPlanTaskCreateForm>;
}

type SectionProps = {
    title: string;
    description: string;
    children: ReactNode;
}

function FormSection({ title, description, children }: SectionProps) {
    return (
        <section className="space-y-4">
            <header className="flex items-baseline justify-between gap-4 border-b border-line pb-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">{title}</h3>
                <p className="text-right text-xs text-ink-subtle">{description}</p>
            </header>
            {children}
        </section>
    )
}

export function WeeklyPlanTaskFormComponent({ register, errors, control }: Props) {
    return (
        <div className="space-y-7">
            <FormSection title="Producto" description="SKU y línea donde se produce">
                <PerformanceSelectFormField<WeeklyPlanTaskCreateForm>
                    name="line_sku_id"
                    control={control}
                    validation={{ required: 'Selecciona un SKU' }}
                    errorMessage={errors.line_sku_id?.message}
                />
            </FormSection>

            <FormSection title="Producción" description="Cantidad y destino del pedido">
                <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-[minmax(0,10rem)_1fr]">
                    <TextFormField<WeeklyPlanTaskCreateForm>
                        name="boxes"
                        label="Cajas"
                        placeholder="0"
                        register={register}
                        type="number"
                        validation={{ required: 'Ingresa la cantidad de cajas', valueAsNumber: true }}
                        errorMessage={errors.boxes?.message}
                    />

                    <TextFormField<WeeklyPlanTaskCreateForm>
                        name="destination"
                        label="Destino"
                        placeholder="Ej. Estados Unidos"
                        register={register}
                        type="text"
                        validation={{ required: 'Ingresa el destino' }}
                        errorMessage={errors.destination?.message}
                    />
                </div>
            </FormSection>

            <FormSection title="Programación" description="Opcional · se puede asignar después">
                <div className="sm:max-w-xs">
                    <DateFormField<WeeklyPlanTaskCreateForm>
                        name="operation_date"
                        label="Fecha de operación"
                        register={register}
                        validation={{}}
                        errorMessage={errors.operation_date?.message}
                    />
                </div>
            </FormSection>
        </div>
    )
}
