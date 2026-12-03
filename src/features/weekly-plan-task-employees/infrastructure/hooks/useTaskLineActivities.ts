import { useQuery } from "@tanstack/react-query";
import { lineActivitiesProvider, lineActivitiesQueryKey } from "@/features/line-activities/line-activities";
import { missingPermissionError, usePermissions } from "@/features/shared/shared";

export function useTaskLineActivities(lineSkuId: number) {
    const { hasPermission } = usePermissions();
    const allowed = hasPermission('performances.view');

    const query = useQuery({
        queryKey: lineActivitiesQueryKey(lineSkuId),
        queryFn: () => lineActivitiesProvider.getLineActivities(lineSkuId),
        enabled: lineSkuId > 0 && allowed,
        retry: false
    });

    if (allowed) return query;

    return { ...query, error: missingPermissionError('performances.view') };
}
