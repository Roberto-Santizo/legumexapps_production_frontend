import { setQueryParams } from "@/features/shared/shared";
import { isAxiosError, type AxiosInstance } from "axios";
import type { z } from "zod";
import { DashboardInProgressTasksSchema, DashboardWeeklyFinishedTasksSchema, DashboardWeeklyLineComplianceSchema, type DashboardDatasource, type DashboardInProgressTasks, type DashboardWeeklyFinishedTasks, type DashboardWeeklyLineCompliance } from "@/features/dashboard/dashboard";

export class DashboardDatasourceImpl implements DashboardDatasource {
    constructor(private api: AxiosInstance, private url = '/dashboards') { }

    getInProgressTasks(): Promise<DashboardInProgressTasks> {
        return this.fetch('inProgressTasks', DashboardInProgressTasksSchema);
    }

    getWeeklyFinishedTasks(weeklyPlanId: string): Promise<DashboardWeeklyFinishedTasks> {
        return this.fetch('weeklyFinishedTasks', DashboardWeeklyFinishedTasksSchema, { weeklyPlanId });
    }

    getWeeklyLineCompliance(weeklyPlanId: string): Promise<DashboardWeeklyLineCompliance> {
        return this.fetch('weeklyLineCompliance', DashboardWeeklyLineComplianceSchema, { weeklyPlanId });
    }

    private async fetch<T extends z.ZodType>(resource: string, schema: T, query: Record<string, string> = {}): Promise<z.infer<T>> {
        try {
            const params = setQueryParams(query).toString();
            const { data } = await this.api.get(`${this.url}/${resource}${params ? `?${params}` : ''}`);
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
