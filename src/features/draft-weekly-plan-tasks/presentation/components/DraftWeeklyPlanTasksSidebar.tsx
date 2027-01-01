import { CustomFilledButton, useNotification, Can } from "@/features/shared/shared";
import { ClipboardList, PlusIcon } from "lucide-react";
import { DraftWeeklyPlanTaskComponent, DraftWeeklyPlanTasksFilters, draftTaskCountLabel, draftWeeklyPlanTaskProvider, ModalCreateDraftWeeklyPlanTask, ModalUpdateDraftWeeklyPlanTask, useDraftTaskSearchableFilters } from "@/features/draft-weekly-plan-tasks/draft-weekly-plan-tasks";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useState } from "react";

export function DraftWeeklyPlanTasksSidebar() {
    const { id } = useParams();
    const notification = useNotification();
    const [taskId, setTaskId] = useState('');
    const [createModal, setCreateModal] = useState(false);
    const queryClient = useQueryClient();
    const { filters, selectedLine, selectedSku, destinationSearch, setDestinationSearch, hasFilters, handleLineChange, handleSkuChange, handleClearFilters } = useDraftTaskSearchableFilters();

    const { data, isLoading, isFetching, refetch } = useQuery({
        queryKey: ['getDraftWeeklyPlanTasksSidebar', id, filters],
        queryFn: () => draftWeeklyPlanTaskProvider.getDraftWeeklyPlanTasks(id!, '', '', filters),
        placeholderData: keepPreviousData
    });

    const refetchPlanData = () => {
        queryClient.invalidateQueries({ queryKey: ['getHoursPerLineByDraftWeeklyPlanId', id] });
        queryClient.invalidateQueries({ queryKey: ['getPackingMaterialNecessityById', id] });
        queryClient.invalidateQueries({ queryKey: ['getRawNecessityById', id] });
        refetch();
    }

    const { mutate } = useMutation({
        mutationFn: (id: string) => draftWeeklyPlanTaskProvider.deleteDraftWeeklyPlanTaskById(id),
        onSuccess: (message) => {
            notification.success(message);
            refetchPlanData();
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });


    const handleDeleteTask = (id: string) => notification.question('¿Desea eliminar la tarea?', 'Eliminar', 'La tarea se eliminará del sistema', () => mutate(id));

    const closeUpdateModal = () => setTaskId('');

    return (
        <aside className="flex w-full shrink-0 flex-col space-y-3 max-lg:rounded-xl max-lg:border max-lg:border-line max-lg:bg-surface max-lg:p-4 lg:h-dvh lg:w-80 lg:p-5 lg:shadow-xl">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-ink">Tareas</h3>
                <Can permission="draft-weekly-plans.manage">
                    <CustomFilledButton
                        label="Crear"
                        type="button"
                        icon={<PlusIcon />}
                        onClick={() => setCreateModal(true)}
                    />
                </Can>
            </div>

            <DraftWeeklyPlanTasksFilters
                selectedLine={selectedLine}
                selectedSku={selectedSku}
                destinationSearch={destinationSearch}
                hasFilters={hasFilters}
                statusLabel={isFetching ? 'Buscando…' : data ? draftTaskCountLabel(data.data.length) : ''}
                onLineChange={handleLineChange}
                onSkuChange={handleSkuChange}
                onDestinationSearchChange={setDestinationSearch}
                onClear={handleClearFilters}
            />

            <div className="space-y-3 lg:overflow-y-auto">
                {isLoading && (
                    <div className="flex h-40 items-center justify-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-ink" />
                    </div>
                )}

                {data && data.data.length === 0 && (
                    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-surface py-10 text-center">
                        <ClipboardList className="size-6 text-ink-subtle" />
                        <p className="text-sm text-ink-muted">{hasFilters ? 'Ninguna tarea coincide con los filtros' : 'No hay tareas registradas para este plan semanal'}</p>
                    </div>
                )}

                    {data?.data.map(task => (
                        <DraftWeeklyPlanTaskComponent key={task.id} task={task} deleteTask={handleDeleteTask} setTaskId={setTaskId}/>
                    ))}
            </div>

            <ModalCreateDraftWeeklyPlanTask
                modal={createModal}
                closeModal={() => setCreateModal(false)}
                callback={() => refetchPlanData()}
            />

            <ModalUpdateDraftWeeklyPlanTask
                modal={!!taskId}
                closeModal={closeUpdateModal}
                taskId={taskId}
                callback={() => refetchPlanData()}
            />
        </aside>
    )
}
