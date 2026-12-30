import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotification } from "@/features/shared/shared";
import { invalidateWeeklyPlanTaskTimeoutQueries, useWeeklyPlanTaskTimeoutErrorHandler, toTimeoutDatesPayload, toTimeoutUpdatePayload, weeklyPlanTaskTimeoutProvider, type WeeklyPlanTaskTimeout, type WeeklyPlanTaskTimeoutUpdateForm, type WeeklyPlanTaskTimeoutUpdatePayload } from "@/features/weekly-plan-task-timeouts/weekly-plan-task-timeouts";

type Options = {
    timeout: WeeklyPlanTaskTimeout | null;
    weeklyPlanTaskId: string;
    datesOnly: boolean;
    onSuccess: () => void;
}

export function useUpdateWeeklyPlanTaskTimeout({ timeout, weeklyPlanTaskId, datesOnly, onSuccess }: Options) {
    const notification = useNotification();
    const queryClient = useQueryClient();
    const handleError = useWeeklyPlanTaskTimeoutErrorHandler(weeklyPlanTaskId);

    const { mutate, isPending } = useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: WeeklyPlanTaskTimeoutUpdatePayload }) => weeklyPlanTaskTimeoutProvider.updateWeeklyPlanTaskTimeoutById(id, payload),
        onSuccess: (message) => {
            notification.success(message);
            invalidateWeeklyPlanTaskTimeoutQueries(queryClient, weeklyPlanTaskId);
            onSuccess();
        },
        onError: (err) => handleError(err.message)
    });

    const updateTimeout = (form: WeeklyPlanTaskTimeoutUpdateForm) => {
        if (!timeout) return;

        const payload = datesOnly ? toTimeoutDatesPayload(timeout, form) : toTimeoutUpdatePayload(timeout, form);

        if (Object.keys(payload).length === 0) {
            notification.information('No hay cambios para guardar');
            return;
        }

        mutate({ id: String(timeout.id), payload });
    };

    return { updateTimeout, isUpdating: isPending };
}
