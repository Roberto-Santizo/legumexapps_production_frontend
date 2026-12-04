import type { DashboardDatasource, DashboardInProgressTasks, DashboardRepository, DashboardWeeklyFinishedTasks, DashboardWeeklyLineCompliance } from "@/features/dashboard/dashboard";

export class DashboardRepositoryImpl implements DashboardRepository {
    constructor(private datasource: DashboardDatasource) { }

    getInProgressTasks(): Promise<DashboardInProgressTasks> {
        return this.datasource.getInProgressTasks();
    }

    getWeeklyFinishedTasks(weeklyPlanId: string): Promise<DashboardWeeklyFinishedTasks> {
        return this.datasource.getWeeklyFinishedTasks(weeklyPlanId);
    }

    getWeeklyLineCompliance(weeklyPlanId: string): Promise<DashboardWeeklyLineCompliance> {
        return this.datasource.getWeeklyLineCompliance(weeklyPlanId);
    }
}
