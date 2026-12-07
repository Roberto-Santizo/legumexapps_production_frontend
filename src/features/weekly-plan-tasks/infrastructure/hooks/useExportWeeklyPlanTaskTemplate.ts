import { useMutation } from "@tanstack/react-query";
import { downloadBlobFile, useNotification } from "@/features/shared/shared";
import { getWeeklyPlanTaskProductionControlFileName, weeklyPlanTaskProvider, type WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export function useExportWeeklyPlanTaskTemplate() {
    const notification = useNotification();

    const { mutate, isPending } = useMutation({
        mutationFn: (task: WeeklyPlanTask) => weeklyPlanTaskProvider.exportWeeklyPlanTaskTemplate(`${task.id}`),
        onSuccess: (file, task) => downloadBlobFile(file.blob, file.fileName ?? getWeeklyPlanTaskProductionControlFileName(task)),
        onError: (error) => notification.error(error.message)
    });

    const exportTemplate = (task: WeeklyPlanTask) => {
        if (!isPending) mutate(task);
    };

    return { exportTemplate, isExporting: isPending };
}
