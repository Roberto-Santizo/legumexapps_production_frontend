import type { DashboardInProgressTasks, DashboardWeeklyFinishedTasks, DashboardWeeklyLineCompliance } from "@/features/dashboard/dashboard";

export abstract class DashboardDatasource {
    abstract getInProgressTasks(): Promise<DashboardInProgressTasks>;
    abstract getWeeklyFinishedTasks(weeklyPlanId: string): Promise<DashboardWeeklyFinishedTasks>;
    abstract getWeeklyLineCompliance(weeklyPlanId: string): Promise<DashboardWeeklyLineCompliance>;
}
