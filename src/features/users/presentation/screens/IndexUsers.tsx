import { FiltersButton, FiltersDrawer, ActionsMenu, CustomFilledButton, Loading, Pagination, Table, Tbody, Td, Th, Thead, Title, Tr, usePagination } from "@/features/shared/shared";
import { EditIcon, EyeIcon, PlusIcon } from "lucide-react";
import { UserRoleTag, userFilterFields, userProvider, useUserFilters } from "@/features/users/users";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";

export function IndexUsers() {
    const navigate = useNavigate();

    const [searchParams, setSearchParams] = useSearchParams();
    const { page, rowsPerPage } = usePagination(searchParams);
    const [showFilters, setShowFilters] = useState(false);
    const { filters, setFilters, clearFilters } = useUserFilters();

    const { data, isLoading } = useQuery({
        queryKey: ['getUsers', page + 1, rowsPerPage, filters],
        queryFn: () => userProvider.getUsers(`${rowsPerPage}`, `${page + 1}`, filters)
    });

    if (isLoading) return <Loading />
    if (data) return (
        <div className="space-y-5">
            <div className="flex justify-between items-center">
                <Title title="Usuarios" subtitle="Cuentas con acceso al sistema y sus permisos" />
                <div className="flex gap-3">
                    <FiltersButton filters={filters} onClick={() => setShowFilters(true)} />
                    <CustomFilledButton
                        label="Crear Usuario"
                        type="button"
                        icon={<PlusIcon />}
                        onClick={() => navigate('/usuarios/crear')}
                    />
                </div>
            </div>

            <FiltersDrawer
                open={showFilters}
                close={() => setShowFilters(false)}
                fields={userFilterFields}
                filters={filters}
                setFilters={setFilters}
                clearFilters={clearFilters}
            />

            <section>
                <Table>
                    <Thead>
                        <Th text="Nombre" />
                        <Th text="Usuario" />
                        <Th text="Rol" />
                        <Th text="Acciones" />
                    </Thead>

                    <Tbody>
                        {data.data.map(item => (
                            <Tr key={item.id}>
                                <Td>{item.name}</Td>
                                <Td className="font-mono text-ink-muted">@{item.username}</Td>
                                <Td><UserRoleTag role={item.role} /></Td>
                                <Td className="flex gap-3">
                                    <ActionsMenu
                                        items={[
                                            { label: "Ver Detalles", icon: <EyeIcon />, onClick: () => navigate(`/usuarios/${item.username}`) },
                                            { label: "Editar", icon: <EditIcon />, onClick: () => navigate(`/usuarios/${item.username}/editar`) },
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
