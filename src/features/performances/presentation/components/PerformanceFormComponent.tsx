import { linesOptions, linesRepositoryProvider } from "@/features/lines/lines";
import { paymentMethodOptions, type PerformanceForm } from "@/features/performances/performances";
import { SelectFormField, TextFormField, usePermissions } from "@/features/shared/shared";
import { skuOptions, skuProvider } from "@/features/skus/skus";
import { useQuery } from "@tanstack/react-query";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";

type Props = {
    register: UseFormRegister<PerformanceForm>;
    errors: FieldErrors<PerformanceForm>;
    control: Control<PerformanceForm, any>;
    lineLocked?: boolean;
}

export function PerformanceFormComponent({ register, errors, control, lineLocked = false }: Props) {
    const { hasPermission } = usePermissions();
    const canListSkus = hasPermission('skus.view');
    const canListLines = hasPermission('lines.view');

    const { data: skusData } = useQuery({
        queryKey: ['getSkus'],
        queryFn: () => skuProvider.getSkus('', ''),
        enabled: canListSkus
    });

    const { data: linesData } = useQuery({
        queryKey: ['getLines'],
        queryFn: () => linesRepositoryProvider.getLines('', ''),
        enabled: canListLines
    });

    const ready = (!canListSkus || skusData) && (!canListLines || linesData);

    if (ready) return (
        <>
            <SelectFormField<PerformanceForm>
                name="sku_id"
                label="SKU"
                control={control}
                validation={{ required: 'El campo es requerido' }}
                options={skuOptions(skusData?.data ?? [])}
                requiredPermission="skus.view"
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
