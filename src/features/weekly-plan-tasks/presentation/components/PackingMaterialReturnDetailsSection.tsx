import { TextAreaFormField, TextFormField } from "@/features/shared/shared";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { DeliveryStepSection, type PackingMaterialReturnForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    register: UseFormRegister<PackingMaterialReturnForm>;
    errors: FieldErrors<PackingMaterialReturnForm>;
}

export function PackingMaterialReturnDetailsSection({ register, errors }: Props) {
    return (
        <DeliveryStepSection step={1} title="Datos de la devolución" hint="Referencia del documento y quién regresa el material a bodega.">
            <div className="grid gap-4 sm:grid-cols-2">
                <TextFormField<PackingMaterialReturnForm>
                    label="Referencia"
                    name="reference"
                    type="text"
                    placeholder="DEV-00123"
                    register={register}
                    validation={{ required: 'El campo es requerido' }}
                    errorMessage={errors.reference?.message}
                />

                <TextFormField<PackingMaterialReturnForm>
                    label="Responsable"
                    name="responsable"
                    type="text"
                    placeholder="Nombre de quien devuelve"
                    register={register}
                    validation={{ required: 'El campo es requerido' }}
                    errorMessage={errors.responsable?.message}
                />

                <div className="sm:col-span-2">
                    <TextAreaFormField<PackingMaterialReturnForm>
                        label="Observaciones (opcional)"
                        name="observations"
                        placeholder="Material dañado, cajas abiertas, etc."
                        register={register}
                        validation={{}}
                        errorMessage={errors.observations?.message}
                    />
                </div>
            </div>
        </DeliveryStepSection>
    )
}
