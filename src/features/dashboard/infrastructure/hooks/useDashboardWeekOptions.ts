import { useQuery } from "@tanstack/react-query";
import { usePermissions } from "@/features/shared/shared";
import { weeklyPlanProvider } from "@/features/weekly-plans/weekly-plans";
import { WEEKLY_PLANS_PERMISSION, buildWeekOptions } from "@/features/dashboard/infrastructure/utils/utils";

export function useDashboardWeekOptions() {
    const { hasPermission } = usePermissions();
    const canList = hasPermission(WEEKLY_PLANS_PERMISSION);

    const { data } = useQuery({
        queryKey: ['getWeeklyPlans', 'dashboard'],
        queryFn: () => weeklyPlanProvider.getWeeklyPlans('', ''),
        enabled: canList
    });

    return {
        canList,
        options: buildWeekOptions(data?.data ?? [])
    };
}
