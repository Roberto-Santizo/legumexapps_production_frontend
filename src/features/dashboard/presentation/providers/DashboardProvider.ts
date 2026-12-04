import type { DashboardInProgressTasks, DashboardRepository, DashboardWeeklyFinishedTasks, DashboardWeeklyLineCompliance } from "@/features/dashboard/dashboard";
import { DashboardDatasourceImpl, DashboardRepositoryImpl } from "@/features/dashboard/infrastructure/infrastructure";
import api from "@/config/http/axios";

export class DashboardProvider {
    constructor(private repository: DashboardRepository) { }

    getInProgressTasks(): Promise<DashboardInProgressTasks> {
        return this.repository.getInProgressTasks();
    }

    getWeeklyFinishedTasks(weeklyPlanId: string): Promise<DashboardWeeklyFinishedTasks> {
        return this.repository.getWeeklyFinishedTasks(weeklyPlanId);
    }

    getWeeklyLineCompliance(weeklyPlanId: string): Promise<DashboardWeeklyLineCompliance> {
        return this.repository.getWeeklyLineCompliance(weeklyPlanId);
    }
}

const datasource = new DashboardDatasourceImpl(api);
const repository = new DashboardRepositoryImpl(datasource);
export const dashboardProvider = new DashboardProvider(repository);
