import { CustomFilledButton, SelectFormField, useNotification, type Option } from "@/features/shared/shared";
import { userPermissionProvider, type UserPermissionForm } from "@/features/user-permissions/user-permissions";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { PlusIcon } from "lucide-react";

type Props = {
    userId: number;
    options: Option[];
    onAdded: () => void;
}

export function UserPermissionAddForm({ userId, options, onAdded }: Props) {
    const notification = useNotification();

    const {
        handleSubmit,
        control,
        reset,
        formState: { errors }
    } = useForm<UserPermissionForm>();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: UserPermissionForm) => userPermissionProvider.createUserPermission(payload),
        onSuccess: (message) => {
            notification.success(message);
            reset({ permission_id: undefined });
            onAdded();
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const onSubmit = (payload: UserPermissionForm) => mutate({ ...payload, user_id: userId });

    if (!options.length) return (
        <p className="rounded-lg border border-line bg-canvas px-4 py-3 text-sm text-ink-muted">
            El usuario ya tiene todos los permisos disponibles.
        </p>
    )

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
            <SelectFormField<UserPermissionForm>
                name="permission_id"
                label="Agregar permiso"
                options={options}
                control={control}
                validation={{ required: 'Selecciona un permiso' }}
                errorMessage={errors.permission_id?.message}
                disabled={isPending}
            />

            <CustomFilledButton
                type="submit"
                label="Agregar"
                icon={<PlusIcon className="size-4" />}
                disabled={isPending}
                className="sm:mt-7"
            />
        </form>
    )
}
