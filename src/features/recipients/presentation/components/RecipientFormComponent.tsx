import { TextFormField } from "@/features/shared/shared";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { RECIPIENT_MAX_WEIGHT, RecipientWeightNote, type RecipientForm } from "@/features/recipients/recipients";

type Props = {
    register: UseFormRegister<RecipientForm>;
    errors: FieldErrors<RecipientForm>;
}

export function RecipientFormComponent({ register, errors }: Props) {
    return (
        <>
            <TextFormField<RecipientForm>
                name="name"
                label="Nombre"
                placeholder="Nombre del recipiente"
                register={register}
                type="text"
                validation={{
                    required: 'El campo es requerido',
                    maxLength: { value: 255, message: 'El nombre no debe exceder 255 caracteres' }
                }}
                errorMessage={errors.name?.message}
            />

            <TextFormField<RecipientForm>
                name="weight"
                label="Peso (LBS)"
                placeholder="Peso en libras, ej. 1.25"
                register={register}
                type="number"
                step="0.01"
                min={0}
                validation={{
                    required: 'El campo es requerido',
                    valueAsNumber: true,
                    min: { value: 0, message: 'El peso no puede ser negativo' },
                    max: { value: RECIPIENT_MAX_WEIGHT, message: 'El peso no debe exceder 999,999.99 LBS' }
                }}
                errorMessage={errors.weight?.message}
            />

            <RecipientWeightNote />
        </>
    )
}
