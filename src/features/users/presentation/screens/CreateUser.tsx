import { CustomFilledButton, CustomForm, Title, useNotification } from "@/features/shared/shared";
import { UserFormComponent, userProvider, type UserForm } from "@/features/users/users";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function CreateUser() {
    const notification = useNotification();
    const navigate = useNavigate();

    const {
        handleSubmit,
        register,
        control,
        formState: { errors }
    } = useForm<UserForm>();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: UserForm) => userProvider.createUser(payload),
        onSuccess: (message, payload) => {
            notification.success(message);
            navigate(`/usuarios/${payload.username}`);
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const onSubmit = (payload: UserForm) => mutate(payload);
    return (
        <div className="space-y-5">
            <Title title="Crear Usuario" subtitle="Registra la cuenta; los permisos se asignan en el siguiente paso" />

            <CustomForm onSubmit={handleSubmit(onSubmit)}>
                <UserFormComponent register={register} errors={errors} control={control} />
                <CustomFilledButton type="submit" label="Crear y asignar permisos" disabled={isPending} />
            </CustomForm>
        </div>
    )
}
