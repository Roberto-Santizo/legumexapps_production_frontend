import { FiltersButton, FiltersDrawer, ActionsMenu, Loading, Pagination, Table, Tbody, Td, Th, Thead, Title, Tr, usePagination, useNotification, downloadBlobFile } from "@/features/shared/shared";
import { CalendarIcon, EditIcon, EyeIcon, FileDown, PackageIcon } from "lucide-react";
import { weeklyPlanProvider, useWeeklyPlanFilters, weeklyPlanFilterFields, getWeeklyPlanExportFileName, getWeeklyPlanPackingMaterialsExportFileName, type WeeklyPlan } from "@/features/weekly-plans/weekly-plans";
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

    const { data, isLoading } = useQuery({
        queryKey: ['getWeeklyPlans', page + 1, rowsPerPage, filters],
        queryFn: () => weeklyPlanProvider.getWeeklyPlans(`${rowsPerPage}`, `${page + 1}`, filters)
    });

    const { mutate: exportTasks, isPending: isExporting } = useMutation({
        mutationFn: (plan: WeeklyPlan) => weeklyPlanProvider.exportWeeklyPlanTasks(`${plan.id}`),
        onError: (error) => notification.error(error.message),
        onSuccess: (file, plan) => downloadBlobFile(file.blob, file.fileName ?? getWeeklyPlanExportFileName(plan.week, plan.year))
    });

    const { mutate: exportPackingMaterials, isPending: isExportingPackingMaterials } = useMutation({
        mutationFn: (plan: WeeklyPlan) => weeklyPlanProvider.exportWeeklyPlanPackingMaterialItems(`${plan.id}`),
        onError: (error) => notification.error(error.message),
        onSuccess: (file, plan) => downloadBlobFile(file.blob, file.fileName ?? getWeeklyPlanPackingMaterialsExportFileName(plan.week, plan.year))
    });

    if (isLoading) return <Loading />
    if (data) return (
        <div className="space-y-5">
            <div className="flex justify-between items-center">
                <Title title="Planes Semanales" subtitle="Listado de planes semanales registrados" />
                <div className="flex gap-3">
                    <FiltersButton filters={filters} onClick={() => setShowFilters(true)} />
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
                                            { label: "Planificación", permission: "weekly-plans.view", icon: <FileDown />, onClick: () => !isExporting && exportTasks(item) },
                                            { label: "Materiales de Empaque", permission: "weekly-plans.view", icon: <PackageIcon />, onClick: () => !isExportingPackingMaterials && exportPackingMaterials(item) },
                                            { label: "Editar", permission: "weekly-plans.update", icon: <EditIcon />, onClick: () => navigate(`/planes-semanales/${item.id}/editar`) },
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
