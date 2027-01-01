import { ActionsMenu, formatNumber, handleSetQueryParam, type ActionMenuItem } from "@/features/shared/shared";
import { ArrowLeftRightIcon, EyeIcon, PersonStandingIcon, PlayIcon, StopCircleIcon, TableIcon, TimerIcon, TimerOffIcon } from "lucide-react";
import { InformationField } from "@/features/shared/shared";
import { getTaskCaptureAction, ModalEndWeeklyPlanTask, ModalUpdateWeeklyPlanTask, ModalUpdateWeeklyPlanTaskStatus, StatusMessageComponent, useStartWeeklyPlanTask, WEEKLY_PLAN_TASK_UPDATE_STATUS_PERMISSION, type WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { RecordedPoundsLabel } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { StoppedLineTag } from "@/features/weekly-plan-task-timeouts/weekly-plan-task-timeouts";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import type { CaptureType } from "@/features/capture-fields/capture-fields";

type Props = {
    task: WeeklyPlanTask;
    captureType?: CaptureType;
    refetch: () => void;
}


export function WeeklyPlanTaskRowComponent({ task, captureType, refetch }: Props) {
    const [modal, setModal] = useState(false);
    const [endModal, setEndModal] = useState(false);
    const [statusModal, setStatusModal] = useState(false);
    const { handleStartTask } = useStartWeeklyPlanTask(refetch);
    const navigate = useNavigate();
    const location = useLocation();
    const isStopped = task.open_timeout_id !== null;
    const captureAction = getTaskCaptureAction(captureType);
    const statusAction: ActionMenuItem = {
        label: "Cambiar Estado",
        permission: WEEKLY_PLAN_TASK_UPDATE_STATUS_PERMISSION,
        icon: <ArrowLeftRightIcon />,
        onClick: () => setStatusModal(true)
    };

    return (
        <article
            className={`relative grid gap-4 border-l-[3px] px-4 py-4 sm:px-5 sm:py-5 transition-colors motion-reduce:transition-none sm:grid-cols-[minmax(0,1fr)_13rem_auto] sm:items-center sm:gap-8 `}
        >
            <div className="min-w-0">
                <div className="flex flex-col items-start gap-2 max-sm:pr-10 sm:flex-row sm:items-center sm:justify-between">

                    <h3 className="min-w-0 max-w-full text-base sm:truncate font-semibold leading-tight tracking-tight text-ink" title={task.sku_name}>
                        {task.sku_name}
                    </h3>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {isStopped && <StoppedLineTag />}
                        <StatusMessageComponent message={task.status_message} status={task.status} />
                    </div>
                </div>

                <dl className="mt-3 grid grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-3">
                    <InformationField label="Código" value={task.sku_code} mono />
                    <InformationField label="Cajas" value={formatNumber(task.boxes)} mono />
                    <InformationField label="Cliente" value={task.sku_client} />
                    <InformationField label="Destino" value={task.destination} />
                    <InformationField label="Posiciones Disponibles" value={`${task.positions}`} />
                </dl>
            </div>

            <div className="sm:text-right">
                <p className="font-mono sm:mt-2 text-xs tabular-nums text-ink-muted">
                    {formatNumber(task.produced_boxes)}
                    <span className="text-ink-subtle"> / {formatNumber(task.boxes)} cajas</span>
                </p>

                {(task.status == 4 || task.recorded_pounds > 0) && (
                    <RecordedPoundsLabel recorded={task.recorded_pounds} planned={task.planned_pounds} />
                )}

            </div>

            <div className="flex items-center gap-1 justify-self-end max-sm:absolute max-sm:right-2 max-sm:top-2">
                {task.status == 1 && <ActionsMenu items={[statusAction]} />}

                {task.status == 2 && (
                    <ActionsMenu
                        items={[
                            { label: "Asignar Personal", permission: "weekly-plan-tasks.execute", icon: <PersonStandingIcon />, onClick: () => navigate(`/planes-semanales/tareas/asignar-personal/${task.id}`) },
                            statusAction,
                        ]}
                    />
                )}

                {task.status == 3 && (
                    <ActionsMenu
                        items={[
                            { label: "Ver Asignaciones", icon: <EyeIcon />, onClick: () => navigate(`/planes-semanales/tareas/asignar-personal/${task.id}`) },
                            { label: "Iniciar Tarea", permission: "weekly-plan-tasks.execute", icon: <PlayIcon />, onClick: () => handleStartTask(String(task.id)) },
                            statusAction,
                        ]}
                    />
                )}

                {task.status == 4 && (
                    <ActionsMenu
                        items={[
                            { label: "Ver Detalles", icon: <EyeIcon />, onClick: () => navigate(`/planes-semanales/tareas/${task.id}`) },
                            { label: captureAction.label, permission: "weekly-plan-tasks.execute", icon: <TableIcon />, onClick: () => handleSetQueryParam(location, navigate, captureAction.queryParam, String(task.id)) },
                            ...(isStopped
                                ? [{ label: "Cerrar Tiempo Muerto", permission: "weekly-plan-tasks.execute" as const, icon: <TimerOffIcon />, onClick: () => handleSetQueryParam(location, navigate, 'endTimeout', String(task.id)) }]
                                : [
                                    { label: "Abrir Tiempo Muerto", permission: "weekly-plan-tasks.execute" as const, icon: <TimerIcon />, onClick: () => handleSetQueryParam(location, navigate, 'startTimeout', String(task.id)) },
                                    { label: "Cerrar Tarea", permission: "weekly-plan-tasks.execute" as const, icon: <StopCircleIcon />, onClick: () => setEndModal(true) },
                                ]),
                            statusAction,
                        ]}
                    />
                )}

                {task.status == 5 && (
                    <ActionsMenu
                        items={[
                            { label: "Ver Detalles", icon: <EyeIcon />, onClick: () => navigate(`/planes-semanales/tareas/${task.id}`) },
                            statusAction,
                        ]}
                    />
                )}

            </div>

            <ModalUpdateWeeklyPlanTask
                modal={modal}
                closeModal={() => setModal(false)}
                refetch={refetch}
                taskId={String(task.id)}
            />

            <ModalUpdateWeeklyPlanTaskStatus modal={statusModal} closeModal={() => setStatusModal(false)} task={task} />

            {task.status == 4 && (
                <ModalEndWeeklyPlanTask
                    modal={endModal}
                    closeModal={() => setEndModal(false)}
                    refetch={refetch}
                    task={task}
                    captureType={captureType}
                />
            )}
        </article>
    )
}
