import type { DashboardClient, DashboardDailyTrendDay, DashboardLine, DashboardRange, DashboardRepository, DashboardSummary, DashboardTimeouts } from "@/features/dashboard/dashboard";
import { DashboardDatasourceImpl, DashboardRepositoryImpl } from "@/features/dashboard/infrastructure/infrastructure";
import api from "@/config/http/axios";

export class DashboardProvider {
    constructor(private repository: DashboardRepository) { }

    getSummary(range: DashboardRange): Promise<DashboardSummary> {
        return this.repository.getSummary(range);
    }

    getLines(range: DashboardRange): Promise<DashboardLine[]> {
        return this.repository.getLines(range);
    }

    getTimeouts(range: DashboardRange): Promise<DashboardTimeouts> {
        return this.repository.getTimeouts(range);
    }

    getDailyTrend(range: DashboardRange): Promise<DashboardDailyTrendDay[]> {
        return this.repository.getDailyTrend(range);
    }

    getClients(range: DashboardRange): Promise<DashboardClient[]> {
        return this.repository.getClients(range);
    }
}

const datasource = new DashboardDatasourceImpl(api);
const repository = new DashboardRepositoryImpl(datasource);
export const dashboardProvider = new DashboardProvider(repository);
