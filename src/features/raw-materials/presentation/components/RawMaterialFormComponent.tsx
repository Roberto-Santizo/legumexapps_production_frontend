import { TextFormField } from "@/features/shared/shared";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { RawMaterialItemForm } from "@/features/raw-materials/raw-materials";

type Props = {
    register: UseFormRegister<RawMaterialItemForm>;
    errors: FieldErrors<RawMaterialItemForm>;
}

export function RawMaterialFormComponent({ register, errors }: Props) {
    return (
        <>
            <TextFormField<RawMaterialItemForm>
                name="code"
                label="Código"
                placeholder="Código de la materia prima"
                register={register}
                type="text"
                validation={{ required: 'El campo es requerido' }}
                errorMessage={errors.code?.message}
            />

            <TextFormField<RawMaterialItemForm>
                name="product_name"
                label="Nombre del Producto"
                placeholder="Nombre del producto"
                register={register}
                type="text"
                validation={{ required: 'El campo es requerido' }}
                errorMessage={errors.product_name?.message}
            />

            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-line px-3 py-2.5 transition-colors hover:border-line-strong">
                <input type="checkbox" {...register('is_trimmed')} className="mt-0.5 size-4 accent-brand" />
                <span>
                    <span className="block text-sm font-medium text-ink">Materia prima recortada</span>
                    <span className="block text-xs text-ink-muted">Marca la materia prima como recortada.</span>
                </span>
            </label>
        </>
    )
}
