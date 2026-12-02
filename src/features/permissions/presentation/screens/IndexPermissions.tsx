import { ActionsMenu, CustomFilledButton, Loading, Pagination, Table, Tbody, Td, Th, Thead, Title, Tr, useNotification, usePagination } from "@/features/shared/shared";
import { EditIcon, PlusIcon, TrashIcon } from "lucide-react";
import { permissionProvider, type Permission } from "@/features/permissions/permissions";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";

export function IndexPermissions() {
    const navigate = useNavigate();
    const notification = useNotification();
    const queryClient = useQueryClient();

    const [searchParams, setSearchParams] = useSearchParams();
    const { page, rowsPerPage } = usePagination(searchParams);

    const { data, isLoading } = useQuery({
        queryKey: ['getPermissions', page + 1, rowsPerPage],
        queryFn: () => permissionProvider.getPermissions(`${rowsPerPage}`, `${page + 1}`)
    });

    const { mutate } = useMutation({
        mutationFn: (id: string) => permissionProvider.deletePermissionById(id),
        onSuccess: (message) => {
            notification.success(message);
            queryClient.invalidateQueries({ queryKey: ['getPermissions'] });
            queryClient.invalidateQueries({ queryKey: ['getAllPermissions'] });
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const handleDelete = (permission: Permission) => {
        notification.question(
            '¿Eliminar este permiso?',
            'Eliminar',
            `"${permission.name}" dejará de estar disponible para asignarse a usuarios.`,
            () => mutate(`${permission.id}`)
        );
    }

    if (isLoading) return <Loading />
    if (data) return (
        <div className="space-y-5">
            <div className="flex justify-between items-center">
                <Title title="Permisos" subtitle="Accesos que se pueden asignar a usuarios con rol Usuario" />
                <CustomFilledButton
                    label="Crear Permiso"
                    type="button"
                    icon={<PlusIcon />}
                    onClick={() => navigate('/permisos/crear')}
                />
            </div>

            <section>
                <Table>
                    <Thead>
                        <Th text="Nombre" />
                        <Th text="Acciones" />
                    </Thead>

                    <Tbody>
                        {data.data.map(item => (
                            <Tr key={item.id}>
                                <Td className="font-mono">{item.name}</Td>
                                <Td className="flex gap-3">
                                    <ActionsMenu
                                        items={[
                                            { label: "Editar", icon: <EditIcon />, onClick: () => navigate(`/permisos/${item.id}/editar`) },
                                            { label: "Eliminar", icon: <TrashIcon />, onClick: () => handleDelete(item), danger: true },
                                        ]}
                                    />
                                </Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </section>

            <Pagination
                count={data.total!}
                page={page}
                rowsPerPage={rowsPerPage}
                setSearchParams={setSearchParams}
            />
        </div>
    )
}
