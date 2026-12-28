import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotification } from "@/features/shared/shared";
import { invalidateTaskStatusQueries, syncTaskStatusQueries, weeklyPlanTaskProvider, type WeeklyPlanTaskStatusForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    taskId: string;
    onUpdated: () => void;
}

export function useUpdateWeeklyPlanTaskStatus({ taskId, onUpdated }: Props) {
    const notification = useNotification();
    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: WeeklyPlanTaskStatusForm) => weeklyPlanTaskProvider.updateWeeklyPlanTaskStatus(taskId, payload),
        onSuccess: ({ message, task }) => {
            notification.success(message);
            onUpdated();
            syncTaskStatusQueries(queryClient, task);
        },
        onError: (err) => {
            notification.error(err.message);
            invalidateTaskStatusQueries(queryClient);
        }
    });

    return { updateStatus: mutate, isUpdating: isPending };
}
