import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { usePermissions } from "@/features/shared/shared";
import type { DashboardRange } from "@/features/dashboard/dashboard";
import { DASHBOARD_PERMISSION, dashboardQueryKey, getDashboardRangeError } from "@/features/dashboard/infrastructure/utils/utils";

export function useDashboardQuery<T>(name: string, range: DashboardRange, queryFn: (range: DashboardRange) => Promise<T>) {
    const { hasPermission } = usePermissions();
    const enabled = hasPermission(DASHBOARD_PERMISSION) && getDashboardRangeError(range) === null;

    return useQuery({
        queryKey: dashboardQueryKey(name, range),
        queryFn: () => queryFn(range),
        enabled,
        placeholderData: keepPreviousData
    });
}
