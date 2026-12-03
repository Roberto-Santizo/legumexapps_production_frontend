import type { DashboardClient, DashboardDailyTrendDay, DashboardLine, DashboardRange, DashboardSummary, DashboardTimeouts } from "@/features/dashboard/dashboard";

export abstract class DashboardRepository {
    abstract getSummary(range: DashboardRange): Promise<DashboardSummary>;
    abstract getLines(range: DashboardRange): Promise<DashboardLine[]>;
    abstract getTimeouts(range: DashboardRange): Promise<DashboardTimeouts>;
    abstract getDailyTrend(range: DashboardRange): Promise<DashboardDailyTrendDay[]>;
    abstract getClients(range: DashboardRange): Promise<DashboardClient[]>;
}
