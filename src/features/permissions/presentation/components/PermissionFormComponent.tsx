import { TextFormField } from "@/features/shared/shared";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { PermissionForm } from "@/features/permissions/permissions";

type Props = {
    register: UseFormRegister<PermissionForm>;
    errors: FieldErrors<PermissionForm>;
}

export function PermissionFormComponent({ register, errors }: Props) {
    return (
        <TextFormField<PermissionForm>
            name="name"
            label="Nombre"
            placeholder="Nombre único del permiso"
            register={register}
            type="text"
            validation={{
                required: 'El campo es requerido',
                maxLength: { value: 255, message: 'Máximo 255 caracteres' }
            }}
            errorMessage={errors.name?.message}
        />
    )
}
