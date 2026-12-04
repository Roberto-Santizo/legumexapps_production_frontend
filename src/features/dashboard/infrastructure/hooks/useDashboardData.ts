import { dashboardProvider } from "@/features/dashboard/dashboard";
import { DASHBOARD_LIVE_REFRESH_MS, dashboardQueryKey } from "@/features/dashboard/infrastructure/utils/utils";
import { useDashboardQuery } from "./useDashboardQuery";

export const useDashboardInProgressTasks = () =>
    useDashboardQuery(
        dashboardQueryKey('inProgressTasks'),
        () => dashboardProvider.getInProgressTasks(),
        { refetchInterval: DASHBOARD_LIVE_REFRESH_MS }
    );

export const useDashboardWeeklyFinishedTasks = (weeklyPlanId: string) =>
    useDashboardQuery(
        dashboardQueryKey('weeklyFinishedTasks', weeklyPlanId),
        () => dashboardProvider.getWeeklyFinishedTasks(weeklyPlanId)
    );

export const useDashboardWeeklyLineCompliance = (weeklyPlanId: string) =>
    useDashboardQuery(
        dashboardQueryKey('weeklyLineCompliance', weeklyPlanId),
        () => dashboardProvider.getWeeklyLineCompliance(weeklyPlanId)
    );
