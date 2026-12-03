import { CustomFilledButton, Loading, Title } from "@/features/shared/shared";
import { UserFullAccessNotice, UserIdentityCard, isAdminRole, userProvider } from "@/features/users/users";
import { UserPermissionsPanel } from "@/features/user-permissions/user-permissions";
import { EditIcon } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export function ShowUser() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data, isLoading } = useQuery({
        queryKey: ['getUserByUsername', id],
        queryFn: () => userProvider.getUserByUsername(id!)
    });

    if (isLoading) return <Loading />
    if (data) return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <Title title="Detalle de Usuario" subtitle="Información de la cuenta y permisos asignados" />
                <CustomFilledButton
                    label="Editar Usuario"
                    type="button"
                    icon={<EditIcon className="size-4" />}
                    onClick={() => navigate(`/usuarios/${data.username}/editar`)}
                />
            </div>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[320px_1fr]">
                <UserIdentityCard user={data} />
                {isAdminRole(data.role)
                    ? <UserFullAccessNotice />
                    : <UserPermissionsPanel userId={data.id} username={data.username} />}
            </div>
        </div>
    )
}
