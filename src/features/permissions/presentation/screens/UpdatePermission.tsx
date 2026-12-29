import { CustomFilledButton, CustomForm, Loading, Title, useNotification } from "@/features/shared/shared";
import { PermissionFormComponent, permissionProvider, type PermissionForm } from "@/features/permissions/permissions";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";

export function UpdatePermission() {
    const { id } = useParams();
    const notification = useNotification();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['getPermissionById', id],
        queryFn: () => permissionProvider.getPermissionById(id!)
    });

    const {
        handleSubmit,
        register,
        formState: { errors },
        setValues
    } = useForm<PermissionForm>();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: PermissionForm) => permissionProvider.updatePermissionById(id!, payload),
        onSuccess: (message) => {
            notification.success(message);
            queryClient.invalidateQueries({ queryKey: ['getPermissionById', id] });
            queryClient.invalidateQueries({ queryKey: ['getAllPermissions'] });
            navigate('/permisos');
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    useEffect(() => {
        if (data) {
            setValues({ name: data.name });
        }
    }, [data, setValues]);

    const onSubmit = (payload: PermissionForm) => mutate(payload);
    if (isLoading) return <Loading />
    if (data) return (
        <div className="space-y-5">
            <Title title="Actualizar Permiso" subtitle="El cambio de nombre aplica a todos los usuarios que lo tienen asignado" />

            <CustomForm onSubmit={handleSubmit(onSubmit)}>
                <PermissionFormComponent register={register} errors={errors} />
                <CustomFilledButton type="submit" label="Guardar Cambios" disabled={isPending} />
            </CustomForm>
        </div>
    )
}
