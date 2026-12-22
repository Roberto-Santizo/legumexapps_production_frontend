import { useQuery } from "@tanstack/react-query";
import { lineActivitiesProvider, lineActivitiesQueryKey } from "@/features/line-activities/line-activities";
import { missingPermissionError, usePermissions } from "@/features/shared/shared";

export function useTaskLineActivities(lineCode: string) {
    const { hasPermission } = usePermissions();
    const allowed = hasPermission('lines.view');

    const query = useQuery({
        queryKey: lineActivitiesQueryKey(lineCode),
        queryFn: () => lineActivitiesProvider.getLineActivities(lineCode),
        enabled: lineCode !== '' && allowed,
        retry: false
    });

    if (allowed) return query;

    return { ...query, error: missingPermissionError('lines.view') };
}
