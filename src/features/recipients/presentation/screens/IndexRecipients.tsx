import { FiltersButton, FiltersDrawer, ActionsMenu, CustomFilledButton, Loading, Pagination, Table, Tbody, Td, Th, Thead, Title, Tr, usePagination, useNotification, Can } from "@/features/shared/shared";
import { EditIcon, EyeIcon, PlusIcon, TrashIcon } from "lucide-react";
import { recipientProvider, useRecipientFilters, recipientFilterFields, RecipientWeightValue, type Recipient } from "@/features/recipients/recipients";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";

export function IndexRecipients() {
    const navigate = useNavigate();
    const notification = useNotification();
    const queryClient = useQueryClient();

    const [searchParams, setSearchParams] = useSearchParams();
    const { page, rowsPerPage } = usePagination(searchParams);
    const [showFilters, setShowFilters] = useState(false);
    const { filters, setFilters, clearFilters } = useRecipientFilters();

    const { data, isLoading } = useQuery({
        queryKey: ['getRecipients', page + 1, rowsPerPage, filters],
        queryFn: () => recipientProvider.getRecipients(`${rowsPerPage}`, `${page + 1}`, filters)
    });

    const { mutate } = useMutation({
        mutationFn: (id: string) => recipientProvider.deleteRecipientById(id),
        onSuccess: (message) => {
            notification.success(message);
            queryClient.invalidateQueries({ queryKey: ['getRecipients'] });
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const handleDelete = (recipient: Recipient) => {
        notification.question(
            '¿Eliminar este recipiente?',
            'Eliminar',
            `"${recipient.name}" se eliminará del catálogo de recipientes.`,
            () => mutate(`${recipient.id}`)
        );
    }

    if (isLoading) return <Loading />
    if (data) return (
        <div className="space-y-5">
            <div className="flex justify-between items-center">
                <Title title="Recipientes" subtitle="Listado de recipientes registrados con su peso en libras (LBS)" />
                <div className="flex gap-3">
                    <FiltersButton filters={filters} onClick={() => setShowFilters(true)} />
                    <Can permission="recipients.manage">
                        <CustomFilledButton
                            label="Crear Recipiente"
                            type="button"
                            icon={<PlusIcon />}
                            onClick={() => navigate('/recipientes/crear')}
                        />
                    </Can>
                </div>
            </div>

            <FiltersDrawer
                open={showFilters}
                close={() => setShowFilters(false)}
                fields={recipientFilterFields}
                filters={filters}
                setFilters={setFilters}
                clearFilters={clearFilters}
            />

            <section>
                <Table>
                    <Thead>
                        <Th text="Nombre" />
                        <Th text="Peso (LBS)" />
                        <Th text="Registrado por" />
                        <Th text="Acciones" />
                    </Thead>

                    <Tbody>
                        {data.data.map(item => (
                            <Tr key={item.id}>
                                <Td>{item.name}</Td>
                                <Td><RecipientWeightValue weight={item.weight} /></Td>
                                <Td>{item.createdBy ?? <span className="text-ink-subtle">Sin registrar</span>}</Td>
                                <Td className="flex gap-3">
                                    <ActionsMenu
                                        items={[
                                            { label: "Ver Detalles", icon: <EyeIcon />, onClick: () => navigate(`/recipientes/${item.id}`) },
                                            { label: "Editar", permission: "recipients.manage", icon: <EditIcon />, onClick: () => navigate(`/recipientes/${item.id}/editar`) },
                                            { label: "Eliminar", permission: "recipients.manage", icon: <TrashIcon />, onClick: () => handleDelete(item), danger: true },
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
