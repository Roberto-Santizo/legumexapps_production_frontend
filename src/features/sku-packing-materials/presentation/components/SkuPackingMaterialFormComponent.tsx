import { PackingMaterialSelectFormField } from "@/features/packing-materials/packing-materials";
import { TextFormField, type Option } from "@/features/shared/shared";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import type { SkuPackingMaterialForm } from "@/features/sku-packing-materials/sku-packing-materials";

type Props = {
    register: UseFormRegister<SkuPackingMaterialForm>;
    errors: FieldErrors<SkuPackingMaterialForm>;
    control: Control<SkuPackingMaterialForm, any>;
    selectedPackingMaterial?: Option;
}

export function SkuPackingMaterialFormComponent({ register, errors, control, selectedPackingMaterial }: Props) {
    return (
        <>
            <PackingMaterialSelectFormField<SkuPackingMaterialForm>
                name="packing_material_id"
                control={control}
                validation={{ required: 'El campo es requerido' }}
                selectedOption={selectedPackingMaterial}
                errorMessage={errors.packing_material_id?.message}
            />

            <TextFormField<SkuPackingMaterialForm>
                name="items_per_box"
                label="Artículos por caja"
                placeholder="Ej. 2"
                register={register}
                type="number"
                step={1}
                min={1}
                validation={{
                    required: 'La cantidad de artículos por caja es obligatoria.',
                    valueAsNumber: true,
                    min: { value: 1, message: 'La cantidad de artículos por caja debe ser al menos 1.' },
                    validate: (value) => Number.isInteger(value) || 'La cantidad de artículos por caja debe ser un número entero.'
                }}
                errorMessage={errors.items_per_box?.message}
            />
        </>
    )
}
