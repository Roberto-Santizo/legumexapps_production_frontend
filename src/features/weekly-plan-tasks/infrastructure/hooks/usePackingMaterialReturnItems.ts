import { useQuery } from "@tanstack/react-query";
import { PACKING_MATERIAL_RETURN_QUERY_KEY, weeklyPlanTaskProvider } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export function usePackingMaterialReturnItems(taskId: string | null, enabled = true) {
    return useQuery({
        queryKey: [PACKING_MATERIAL_RETURN_QUERY_KEY, taskId],
        queryFn: () => weeklyPlanTaskProvider.getPackingMaterialReturnItemsByTaskId(taskId!),
        enabled: enabled && !!taskId,
        retry: false
    });
}
