import { ActionsMenu, handleSetQueryParam, useNotification, usePermissions } from "@/features/shared/shared";
import { ArrowLeftRightIcon, EditIcon, EyeIcon, FileDownIcon, MessageSquareIcon, TrashIcon } from "lucide-react";
import { canRequestPackingMaterialReturn, getMissingBoxes, ModalUpdateWeeklyPlanTask, ModalUpdateWeeklyPlanTaskStatus, useExportWeeklyPlanTaskTemplate, usePackingMaterialReturnItems, WEEKLY_PLAN_TASK_EDIT_PERMISSIONS, WEEKLY_PLAN_TASK_PRODUCTION_CONTROL_PERMISSION, WEEKLY_PLAN_TASK_UPDATE_STATUS_PERMISSION, weeklyPlanTaskProvider, type WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { getTaskStatusTone, PendingPackingMaterialFooter, PendingPackingMaterialReturnFooter, TaskStatusIcon, WeeklyPlanTaskProgressMetric } from "@/features/weekly-plans/weekly-plans";

type Props = {
    task: WeeklyPlanTask;
    refetch: () => void;
}

export function WeeklyPlanTaskByDateComponent({ task, refetch }: Props) {
    const { hasPermission } = usePermissions();
    const [modal, setModal] = useState(false);
    const [statusModal, setStatusModal] = useState(false);
    const notification = useNotification();
    const navigate = useNavigate();
    const location = useLocation();
    const { exportTemplate } = useExportWeeklyPlanTaskTemplate();
    const canManagePackingMaterial = hasPermission('packing-material-transactions.manage');
    const returnQuery = usePackingMaterialReturnItems(
        String(task.id),
        canRequestPackingMaterialReturn(task) && canManagePackingMaterial && hasPermission('weekly-plan-tasks.view')
    );

    const { mutate } = useMutation({
        mutationFn: (id: string) => weeklyPlanTaskProvider.deleteWeeklyPlanTaskById(id),
        onSuccess: (message) => {
            notification.success(message);
            refetch();
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const handleDeleteItem = () => {
        notification.question('¿Desea eliminar la tarea del plan semanal?', 'Eliminar', 'La tarea se eliminará del sistema', () => mutate(String(task.id)));
    }

    const handleOnPackingMaterialAction = () => {
        handleSetQueryParam(location, navigate, 'taskId', `${task.id}`);
    }

    const handleOnPackingMaterialReturnAction = () => {
        handleSetQueryParam(location, navigate, 'returnTaskId', `${task.id}`);
    }

    const handleOnObservationAction = () => {
        handleSetQueryParam(location, navigate, 'taskObservation', `${task.id}`);
    }

    return (
        <article className="group rounded-xl border border-line bg-surface transition-colors duration-150 hover:border-line-strong">
            <header className="flex items-start gap-3 px-4 pt-4">
                <TaskStatusIcon status={task.status} message={task.status_message} />
                <div className="min-w-0 flex-1">
                    <p className={`truncate text-[11.5px] font-semibold ${getTaskStatusTone(task.status).text}`}>{task.status_message}</p>
                    <h3 className="mt-0.5 truncate text-sm font-semibold text-ink" title={task.sku_name}>{task.sku_code}</h3>
                    <p className="mt-0.5 truncate text-xs text-ink-muted">{task.line_name}<span className="mx-1.5 text-ink-subtle">·</span>{task.destination}<span className="mx-1.5 text-ink-subtle">·</span>{task.sku_name}</p>
                </div>
                <ActionsMenu
                    items={[
                            { label: "Ver Detalles", permission: "weekly-plan-tasks.view", icon: <EyeIcon />, onClick: () => navigate(`/planes-semanales/tareas/${task.id}`) },
                            { label: "Editar", permission: WEEKLY_PLAN_TASK_EDIT_PERMISSIONS,icon: <EditIcon />, onClick: () => setModal(true) },
                            { label: "Cambiar Estado", permission: WEEKLY_PLAN_TASK_UPDATE_STATUS_PERMISSION, icon: <ArrowLeftRightIcon />, onClick: () => setStatusModal(true) },
                            { label: "Observaciones", permission: "weekly-plan-tasks.view", icon: <MessageSquareIcon />, onClick: handleOnObservationAction },
                            { label: "Control de Producción", permission: WEEKLY_PLAN_TASK_PRODUCTION_CONTROL_PERMISSION, icon: <FileDownIcon />, onClick: () => exportTemplate(task) },
                            { label: "Eliminar", permission: "weekly-plan-tasks.manage", icon: <TrashIcon />, onClick: handleDeleteItem, danger: true },
                        ]}
                    />
            </header>
            <div className="px-4 pb-4 pt-3">
                <WeeklyPlanTaskProgressMetric label="Cajas" produced={task.produced_boxes} planned={task.boxes} />
            </div>
            {task.status == 1 && canManagePackingMaterial && (
                <PendingPackingMaterialFooter onDeliver={handleOnPackingMaterialAction} />
            )}
            {returnQuery.isSuccess && (
                <PendingPackingMaterialReturnFooter missingBoxes={getMissingBoxes(task)} onReturn={handleOnPackingMaterialReturnAction} />
            )}
            <ModalUpdateWeeklyPlanTask modal={modal} closeModal={() => setModal(false)} refetch={refetch} taskId={String(task.id)} />
            <ModalUpdateWeeklyPlanTaskStatus modal={statusModal} closeModal={() => setStatusModal(false)} task={task} />
        </article>
    );
}
