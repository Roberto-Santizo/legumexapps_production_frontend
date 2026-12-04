import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { usePermissions } from "@/features/shared/shared";
import { DASHBOARD_PERMISSION } from "@/features/dashboard/infrastructure/utils/utils";

type Options = {
    refetchInterval?: number;
};

export function useDashboardQuery<T>(queryKey: readonly unknown[], queryFn: () => Promise<T>, { refetchInterval }: Options = {}) {
    const { hasPermission } = usePermissions();

    return useQuery({
        queryKey,
        queryFn,
        enabled: hasPermission(DASHBOARD_PERMISSION),
        placeholderData: keepPreviousData,
        refetchInterval
    });
}
