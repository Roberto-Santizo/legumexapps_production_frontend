import { Modal } from "@/features/shared/shared";
import { useUpdateWeeklyPlanTaskStatus, WeeklyPlanTaskStatusFormComponent, type WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    modal: boolean;
    closeModal: () => void;
    task: WeeklyPlanTask;
}

export function ModalUpdateWeeklyPlanTaskStatus({ modal, closeModal, task }: Props) {
    const { updateStatus, isUpdating } = useUpdateWeeklyPlanTaskStatus({ taskId: String(task.id), onUpdated: closeModal });

    return (
        <Modal modal={modal} closeModal={closeModal} title="Cambiar Estado" width="sm:max-w-lg">
            <WeeklyPlanTaskStatusFormComponent task={task} isUpdating={isUpdating} onSubmit={updateStatus} />
        </Modal>
    )
}
