import { isAxiosError, type AxiosInstance } from "axios";
import { ApiResponseSchema } from "@/features/shared/shared";
import { toPerformanceRecordError, type PerformanceRecordErrorResponse } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { WeeklyPlanTaskGrnRecordSchema, WeeklyPlanTaskGrnRecordsResponseSchema, type GrnClosingPayload, type GrnRecordCreatePayload, type GrnRecordUpdatePayload, type WeeklyPlanTaskGrnRecord, type WeeklyPlanTaskGrnRecordDatasource } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export class WeeklyPlanTaskGrnRecordDatasourceImpl implements WeeklyPlanTaskGrnRecordDatasource {
    constructor(private api: AxiosInstance, private url = '/weekly-plan-task-grn-records') { }

    async createGrnRecord(payload: GrnRecordCreatePayload): Promise<WeeklyPlanTaskGrnRecord> {
        try {
            const { data } = await this.api.post(this.url, payload);
            const response = WeeklyPlanTaskGrnRecordSchema.safeParse(data['data']);

            if (response.success) {
                return response.data;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError<PerformanceRecordErrorResponse>(error)) throw toPerformanceRecordError(error);

            throw new Error("Error no controlado");
        }
    }

    async getGrnRecords(weeklyPlanTaskId: string): Promise<WeeklyPlanTaskGrnRecord[]> {
        try {
            const url = `${this.url}?weeklyPlanTaskId=${weeklyPlanTaskId}`;
            const { data } = await this.api.get(url);
            const response = WeeklyPlanTaskGrnRecordsResponseSchema.safeParse(data);

            if (response.success) {
                return response.data.data;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }

    async getGrnRecordById(id: string): Promise<WeeklyPlanTaskGrnRecord> {
        try {
            const url = `${this.url}/${id}`;
            const { data } = await this.api.get(url);
            const response = WeeklyPlanTaskGrnRecordSchema.safeParse(data['data']);

            if (response.success) {
                return response.data;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }

    async updateGrnRecordById(id: string, payload: GrnRecordUpdatePayload): Promise<string> {
        try {
            const url = `${this.url}/${id}`;
            const { data } = await this.api.put(url, payload);
            const response = ApiResponseSchema.safeParse(data);

            if (response.success) {
                return response.data.message;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError<PerformanceRecordErrorResponse>(error)) throw toPerformanceRecordError(error);

            throw new Error("Error no controlado");
        }
    }

    async closeGrnRecordById(id: string, payload: GrnClosingPayload): Promise<string> {
        try {
            const url = `${this.url}/${id}/close`;
            const { data } = await this.api.post(url, payload);
            const response = ApiResponseSchema.safeParse(data);

            if (response.success) {
                return response.data.message;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError<PerformanceRecordErrorResponse>(error)) throw toPerformanceRecordError(error);

            throw new Error("Error no controlado");
        }
    }

    async deleteGrnRecordById(id: string): Promise<string> {
        try {
            const url = `${this.url}/${id}`;
            const { data } = await this.api.delete(url);
            const response = ApiResponseSchema.safeParse(data);

            if (response.success) {
                return response.data.message;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }
}
