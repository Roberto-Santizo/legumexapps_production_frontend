import { setQueryParams } from "@/features/shared/shared";
import { isAxiosError, type AxiosInstance } from "axios";
import type { z } from "zod";
import { DashboardClientsSchema, DashboardDailyTrendSchema, DashboardLinesSchema, DashboardSummarySchema, DashboardTimeoutsSchema, type DashboardClient, type DashboardDailyTrendDay, type DashboardDatasource, type DashboardLine, type DashboardRange, type DashboardSummary, type DashboardTimeouts } from "@/features/dashboard/dashboard";

export class DashboardDatasourceImpl implements DashboardDatasource {
    constructor(private api: AxiosInstance, private url = '/dashboards') { }

    getSummary(range: DashboardRange): Promise<DashboardSummary> {
        return this.fetch('summary', range, DashboardSummarySchema);
    }

    getLines(range: DashboardRange): Promise<DashboardLine[]> {
        return this.fetch('lines', range, DashboardLinesSchema);
    }

    getTimeouts(range: DashboardRange): Promise<DashboardTimeouts> {
        return this.fetch('timeouts', range, DashboardTimeoutsSchema);
    }

    getDailyTrend(range: DashboardRange): Promise<DashboardDailyTrendDay[]> {
        return this.fetch('dailyTrend', range, DashboardDailyTrendSchema);
    }

    getClients(range: DashboardRange): Promise<DashboardClient[]> {
        return this.fetch('clients', range, DashboardClientsSchema);
    }

    private async fetch<T extends z.ZodType>(resource: string, range: DashboardRange, schema: T): Promise<z.infer<T>> {
        try {
            const params = setQueryParams(range);
            const { data } = await this.api.get(`${this.url}/${resource}?${params.toString()}`);
            const response = schema.safeParse(data['data']);

            if (response.success) {
                return response.data;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message, { cause: error });
            if (error instanceof Error) throw error;

            throw new Error("Error no controlado", { cause: error });
        }
    }
}
