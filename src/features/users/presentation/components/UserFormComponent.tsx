import { PasswordFormField, SelectFormField, TextFormField } from "@/features/shared/shared";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import { userRoleOptions, type UserForm } from "@/features/users/users";

type Props = {
    register: UseFormRegister<UserForm>;
    errors: FieldErrors<UserForm>;
    control: Control<UserForm>;
}

export function UserFormComponent({ register, errors, control }: Props) {
    return (
        <>
            <TextFormField<UserForm>
                name="name"
                label="Nombre"
                placeholder="Nombre completo"
                register={register}
                type="text"
                validation={{
                    required: 'El campo es requerido',
                    maxLength: { value: 255, message: 'Máximo 255 caracteres' }
                }}
                errorMessage={errors.name?.message}
            />

            <TextFormField<UserForm>
                name="username"
                label="Usuario"
                placeholder="Nombre de usuario para iniciar sesión"
                register={register}
                type="text"
                validation={{
                    required: 'El campo es requerido',
                    maxLength: { value: 255, message: 'Máximo 255 caracteres' },
                    pattern: {
                        value: /^\S+$/,
                        message: 'El usuario no puede contener espacios'
                    }
                }}
                errorMessage={errors.username?.message}
            />

            <SelectFormField<UserForm>
                name="role"
                label="Rol"
                options={userRoleOptions}
                control={control}
                validation={{ required: 'El campo es requerido' }}
                errorMessage={errors.role?.message}
            />

            <PasswordFormField<UserForm>
                name="password"
                label="Contraseña"
                placeholder="Mínimo 8 caracteres"
                register={register}
                validation={{
                    required: 'El campo es requerido',
                    minLength: { value: 8, message: 'La contraseña debe tener al menos 8 caracteres' }
                }}
                errorMessage={errors.password?.message}
            />
        </>
    )
}
