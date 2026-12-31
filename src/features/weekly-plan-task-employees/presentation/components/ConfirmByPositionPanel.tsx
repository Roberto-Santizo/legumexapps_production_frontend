import { useQuery } from "@tanstack/react-query";
import { ZapIcon } from "lucide-react";
import { useNotification } from "@/features/shared/shared";
import { buildConfirmByPositionBody, formatEmployeeCount, getConfirmByPositionBlockReason, getConfirmByPositionQuestion, StaffShortcutButton, taskAvailableEmployeesQueryKey, TaskEmployeeErrorList, useConfirmTaskEmployeesByPosition, weeklyPlanTaskEmployeeProvider } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    taskId: string;
}

export function ConfirmByPositionPanel({ taskId }: Props) {
    const notification = useNotification();
    const { confirm, isPending, errors } = useConfirmTaskEmployeesByPosition(taskId);

    const { data: candidates = [], isLoading } = useQuery({
        queryKey: taskAvailableEmployeesQueryKey(taskId),
        queryFn: () => weeklyPlanTaskEmployeeProvider.getAvailableEmployeesByTaskId(taskId),
        retry: false
    });

    const blockReason = getConfirmByPositionBlockReason(candidates.length, isLoading);

    const handleConfirm = () => {
        const { title, description } = getConfirmByPositionQuestion(candidates.length);
        notification.question(title, 'Sí, confirmar todos', description, () => confirm(buildConfirmByPositionBody(candidates)));
    };

    return (
        <div className="flex-1 basis-60 space-y-3">
            <StaffShortcutButton
                icon={ZapIcon}
                title="Confirmar por posición"
                description={blockReason ?? `Confirma a ${formatEmployeeCount(candidates.length)} en la actividad de su posición. No se puede deshacer.`}
                caution
                isPending={isPending}
                disabled={blockReason !== null}
                onClick={handleConfirm}
            />

            <TaskEmployeeErrorList title="No se pudo confirmar el personal por posición" errors={errors} />
        </div>
    )
}
