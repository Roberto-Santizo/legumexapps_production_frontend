import { FiltersButton, FiltersDrawer, ActionsMenu, CustomFilledButton, Loading, Pagination, Table, Tbody, Td, Th, Thead, Title, Tr, useNotification, usePagination, Can } from "@/features/shared/shared";
import { CalendarIcon, EditIcon, EyeIcon, PlusIcon, TrashIcon } from "lucide-react";
import { weeklyPlanProvider, useWeeklyPlanFilters, weeklyPlanFilterFields } from "@/features/weekly-plans/weekly-plans";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";

export function IndexWeeklyPlans() {
    const navigate = useNavigate();
    const notification = useNotification();

    const [searchParams, setSearchParams] = useSearchParams();
    const { page, rowsPerPage } = usePagination(searchParams);
    const [showFilters, setShowFilters] = useState(false);
    const { filters, setFilters, clearFilters } = useWeeklyPlanFilters();

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['getWeeklyPlans', page + 1, rowsPerPage, filters],
        queryFn: () => weeklyPlanProvider.getWeeklyPlans(`${rowsPerPage}`, `${page + 1}`, filters)
    });

    const { mutate } = useMutation({
        mutationFn: (id: string) => weeklyPlanProvider.deleteWeeklyPlanById(id),
        onSuccess: (message) => {
            notification.success(message);
            refetch();
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const handleDeleteItem = (id: string) => notification.question('¿Desea eliminar el plan semanal?', 'Eliminar', 'El plan semanal se eliminará del sistema', () => mutate(id));
    if (isLoading) return <Loading />
    if (data) return (
        <div className="space-y-5">
            <div className="flex justify-between items-center">
                <Title title="Planes Semanales" subtitle="Listado de planes semanales registrados" />
                <div className="flex gap-3">
                    <FiltersButton filters={filters} onClick={() => setShowFilters(true)} />
                    <Can permission="weekly-plans.manage">
                        <CustomFilledButton
                            label="Crear Plan Semanal"
                            type="button"
                            icon={<PlusIcon />}
                            onClick={() => navigate('/planes-semanales/crear')}
                        />
                    </Can>
                </div>
            </div>

            <FiltersDrawer
                open={showFilters}
                close={() => setShowFilters(false)}
                fields={weeklyPlanFilterFields}
                filters={filters}
                setFilters={setFilters}
                clearFilters={clearFilters}
            />

            <section>
                <Table>
                    <Thead>
                        <Th text="Semana" />
                        <Th text="Año" />
                        <Th text="Acciones" />
                    </Thead>

                    <Tbody>
                        {data.data.map(item => (
                            <Tr key={item.id}>
                                <Td>{item.week}</Td>
                                <Td>{item.year}</Td>
                                <Td>
                                    <ActionsMenu
                                        items={[
                                            { label: "Ver Detalles", icon: <EyeIcon />, onClick: () => navigate(`/planes-semanales/${item.id}`) },
                                            { label: "Calendario", icon: <CalendarIcon />, onClick: () => navigate(`/planes-semanales/calendario/${item.id}`) },
                                            { label: "Editar", permission: "weekly-plans.manage", icon: <EditIcon />, onClick: () => navigate(`/planes-semanales/${item.id}/editar`) },
                                            { label: "Eliminar", permission: "weekly-plans.manage", icon: <TrashIcon />, onClick: () => handleDeleteItem(`${item.id}`), danger: true },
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
