import { useNotification } from "@/features/shared/shared";
import { permissionProvider } from "@/features/permissions/permissions";
import { UserPermissionAddForm, UserPermissionRow, UserPermissionsEmptyState, UserPermissionsSkeleton, getAvailablePermissionOptions, getPermissionCoverageLabel, sortUserPermissions, userPermissionProvider, type UserPermission } from "@/features/user-permissions/user-permissions";
import { useMutation, useQuery } from "@tanstack/react-query";

type Props = {
    userId: number;
    username: string;
}

export function UserPermissionsPanel({ userId, username }: Props) {
    const notification = useNotification();

    const { data: userPermissions, isLoading, refetch } = useQuery({
        queryKey: ['getUserPermissionsByUsername', username],
        queryFn: () => userPermissionProvider.getUserPermissionsByUsername(username)
    });

    const { data: permissions } = useQuery({
        queryKey: ['getAllPermissions'],
        queryFn: () => permissionProvider.getAllPermissions()
    });

    const { mutate, isPending } = useMutation({
        mutationFn: (id: string) => userPermissionProvider.deleteUserPermissionById(id),
        onSuccess: (message) => {
            notification.success(message);
            refetch();
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const handleRemove = (userPermission: UserPermission) => {
        notification.question(
            '¿Quitar este permiso?',
            'Quitar',
            `${username} dejará de tener acceso a "${userPermission.permission}".`,
            () => mutate(`${userPermission.id}`)
        );
    }

    const assigned = sortUserPermissions(userPermissions ?? []);
    const options = getAvailablePermissionOptions(permissions ?? [], assigned);

    return (
        <section className="overflow-hidden rounded-2xl border border-line bg-surface">
            <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-5 py-4">
                <div>
                    <h2 className="text-base font-semibold text-ink">Permisos</h2>
                    <p className="mt-0.5 text-sm text-ink-muted">Define a qué módulos puede acceder este usuario</p>
                </div>

                {permissions && userPermissions && (
                    <span className="font-mono text-xs tabular-nums text-ink-subtle">
                        {getPermissionCoverageLabel(assigned.length, permissions.length)}
                    </span>
                )}
            </header>

            {permissions && userPermissions && (
                <div className="border-b border-line px-5 py-4">
                    <UserPermissionAddForm userId={userId} options={options} onAdded={refetch} />
                </div>
            )}

            {isLoading && <UserPermissionsSkeleton />}

            {userPermissions && (
                assigned.length ? (
                    <ul className="divide-y divide-line">
                        {assigned.map(item => (
                            <UserPermissionRow
                                key={item.id}
                                userPermission={item}
                                onRemove={handleRemove}
                                disabled={isPending}
                            />
                        ))}
                    </ul>
                ) : (
                    <UserPermissionsEmptyState />
                )
            )}
        </section>
    )
}
