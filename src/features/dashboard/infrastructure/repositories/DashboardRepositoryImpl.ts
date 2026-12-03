import type { DashboardClient, DashboardDailyTrendDay, DashboardDatasource, DashboardLine, DashboardRange, DashboardRepository, DashboardSummary, DashboardTimeouts } from "@/features/dashboard/dashboard";

export class DashboardRepositoryImpl implements DashboardRepository {
    constructor(private datasource: DashboardDatasource) { }

    getSummary(range: DashboardRange): Promise<DashboardSummary> {
        return this.datasource.getSummary(range);
    }

    getLines(range: DashboardRange): Promise<DashboardLine[]> {
        return this.datasource.getLines(range);
    }

    getTimeouts(range: DashboardRange): Promise<DashboardTimeouts> {
        return this.datasource.getTimeouts(range);
    }

    getDailyTrend(range: DashboardRange): Promise<DashboardDailyTrendDay[]> {
        return this.datasource.getDailyTrend(range);
    }

    getClients(range: DashboardRange): Promise<DashboardClient[]> {
        return this.datasource.getClients(range);
    }
}
