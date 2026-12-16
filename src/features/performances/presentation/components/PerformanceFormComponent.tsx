import { linesOptions, linesRepositoryProvider } from "@/features/lines/lines";
import { paymentMethodOptions, type PerformanceForm } from "@/features/performances/performances";
import { SelectFormField, TextFormField, usePermissions, type Option } from "@/features/shared/shared";
import { SkuSelectFormField } from "@/features/skus/skus";
import { useQuery } from "@tanstack/react-query";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";

type Props = {
    register: UseFormRegister<PerformanceForm>;
    errors: FieldErrors<PerformanceForm>;
    control: Control<PerformanceForm, any>;
    lineLocked?: boolean;
    selectedSku?: Option | null;
}

export function PerformanceFormComponent({ register, errors, control, lineLocked = false, selectedSku = null }: Props) {
    const { hasPermission } = usePermissions();
    const canListLines = hasPermission('lines.view');

    const { data: linesData } = useQuery({
        queryKey: ['getLines'],
        queryFn: () => linesRepositoryProvider.getLines('', ''),
        enabled: canListLines
    });

    const ready = !canListLines || linesData;

    if (ready) return (
        <>
            <SkuSelectFormField<PerformanceForm>
                name="sku_id"
                control={control}
                validation={{ required: 'El campo es requerido' }}
                selectedOption={selectedSku}
                errorMessage={errors.sku_id?.message}
            />

            <SelectFormField<PerformanceForm>
                name="line_id"
                label="Línea"
                control={control}
                validation={{ required: 'El campo es requerido' }}
                options={linesOptions(linesData?.data ?? [])}
                requiredPermission="lines.view"
                errorMessage={errors.line_id?.message}
                disabled={lineLocked}
            />

            <TextFormField<PerformanceForm>
                name="lbs_performance"
                label="Libras de Rendimiento"
                placeholder="Libras de rendimiento"
                register={register}
                type="number"
                validation={{ required: 'El campo es requerido', valueAsNumber: true }}
                errorMessage={errors.lbs_performance?.message}
            />

            <TextFormField<PerformanceForm>
                name="accepted_percentage"
                label="Porcentaje Aceptado"
                placeholder="Porcentaje aceptado"
                register={register}
                type="number"
                validation={{ required: 'El campo es requerido', valueAsNumber: true }}
                errorMessage={errors.accepted_percentage?.message}
            />

            <SelectFormField<PerformanceForm>
                name="payment_method"
                label="Método de Pago"
                control={control}
                validation={{ required: 'El campo es requerido' }}
                options={paymentMethodOptions}
                errorMessage={errors.payment_method?.message}
            />
        </>
    )
}
