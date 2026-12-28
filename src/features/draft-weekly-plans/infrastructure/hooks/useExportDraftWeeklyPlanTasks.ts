import { useMutation } from "@tanstack/react-query";
import { downloadBlobFile, useNotification } from "@/features/shared/shared";
import { draftWeeklyPlanProvider, getDraftWeeklyPlanExportFileName, type DraftWeeklyPlan } from "@/features/draft-weekly-plans/draft-weekly-plans";

export function useExportDraftWeeklyPlanTasks(plan: DraftWeeklyPlan) {
    const notification = useNotification();

    const { mutate, isPending } = useMutation({
        mutationFn: () => draftWeeklyPlanProvider.exportDraftWeeklyPlanTasks(`${plan.id}`),
        onSuccess: (file) => downloadBlobFile(file.blob, file.fileName ?? getDraftWeeklyPlanExportFileName(plan)),
        onError: (error) => notification.error(error.message)
    });

    return { exportTasks: () => mutate(), isExporting: isPending };
}
