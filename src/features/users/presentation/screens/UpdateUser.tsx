import { CustomFilledButton, CustomForm, Loading, Title, useNotification } from "@/features/shared/shared";
import { UserFormComponent, userProvider, type UserForm } from "@/features/users/users";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";

export function UpdateUser() {
    const { id } = useParams();
    const notification = useNotification();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['getUserByUsername', id],
        queryFn: () => userProvider.getUserByUsername(id!)
    });

    const {
        handleSubmit,
        register,
        control,
        formState: { errors },
        setValues
    } = useForm<UserForm>();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: UserForm) => userProvider.updateUserByUsername(id!, payload),
        onSuccess: (message, payload) => {
            notification.success(message);
            queryClient.invalidateQueries({ queryKey: ['getUserByUsername'] });
            navigate(`/usuarios/${payload.username}`);
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    useEffect(() => {
        if (data) {
            setValues({ name: data.name, username: data.username, role: data.role, password: '' });
        }
    }, [data, setValues]);

    const onSubmit = (payload: UserForm) => mutate(payload);
    if (isLoading) return <Loading />
    if (data) return (
        <div className="space-y-5">
            <Title title="Actualizar Usuario" subtitle="Ingresa una contraseña para guardar los cambios; puede ser la misma" />

            <CustomForm onSubmit={handleSubmit(onSubmit)}>
                <UserFormComponent register={register} errors={errors} control={control} />
                <CustomFilledButton type="submit" label="Guardar Cambios" disabled={isPending} />
            </CustomForm>
        </div>
    )
}
