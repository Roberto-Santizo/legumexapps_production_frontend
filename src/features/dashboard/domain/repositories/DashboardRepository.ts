import type { DashboardInProgressTasks, DashboardWeeklyFinishedTasks, DashboardWeeklyLineCompliance } from "@/features/dashboard/dashboard";

export abstract class DashboardRepository {
    abstract getInProgressTasks(): Promise<DashboardInProgressTasks>;
    abstract getWeeklyFinishedTasks(weeklyPlanId: string): Promise<DashboardWeeklyFinishedTasks>;
    abstract getWeeklyLineCompliance(weeklyPlanId: string): Promise<DashboardWeeklyLineCompliance>;
}
