import { CustomFilledButton, CustomForm, Title, useNotification } from "@/features/shared/shared";
import { PermissionFormComponent, permissionProvider, type PermissionForm } from "@/features/permissions/permissions";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function CreatePermission() {
    const notification = useNotification();
    const navigate = useNavigate();

    const {
        handleSubmit,
        register,
        formState: { errors }
    } = useForm<PermissionForm>();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: PermissionForm) => permissionProvider.createPermission(payload),
        onSuccess: (message) => {
            notification.success(message);
            navigate('/permisos');
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const onSubmit = (payload: PermissionForm) => mutate(payload);
    return (
        <div className="space-y-5">
            <Title title="Crear Permiso" subtitle="Registra un nuevo acceso para asignar a usuarios" />

            <CustomForm onSubmit={handleSubmit(onSubmit)}>
                <PermissionFormComponent register={register} errors={errors} />
                <CustomFilledButton type="submit" label="Crear" disabled={isPending} />
            </CustomForm>
        </div>
    )
}
