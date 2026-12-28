import { ApiResponseSchema, setQueryParams, getFileNameFromDisposition, getBlobErrorMessage, type ExportedFile } from "@/features/shared/shared";
import { isAxiosError, type AxiosInstance } from "axios";
import { WeeklyPlanTaskSchema, toEndTaskError, PaginatedWeeklyPlanTasksSchema, type WeeklyPlanTaskDatasource, type WeeklyPlanTask, type WeeklyPlanTaskCreateForm, type WeeklyPlanTaskUpdateForm, type PaginatedWeeklyPlanTasks, type AssignOperationDateForm, type SplitWeeklyPlanTaskForm, type WeeklyPlanTaskPackingMaterialItem, WeeklyPlanTaskPackingMaterialItemSchema, type WeeklyPlanTaskFilters, type WeeklyPlanTaskEndPayload, type WeeklyPlanTaskEndResult, type WeeklyPlanTaskStatusForm, type WeeklyPlanTaskStatusResult, PackingMaterialReturnItemSchema, buildPackingMaterialReturnFormData, type PackingMaterialReturnItem, type PackingMaterialReturnForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { z } from "zod";

export class WeeklyPlanTaskDatasourceImpl implements WeeklyPlanTaskDatasource {
    constructor(private api: AxiosInstance, private url = '/weekly-plan-tasks') { }

    async exportWeeklyPlanTaskTemplate(id: string): Promise<ExportedFile> {
        try {
            const url = `${this.url}/${id}/exportTemplate`;
            const { data, headers } = await this.api.get<Blob>(url, { responseType: 'blob' });

            if (data instanceof Blob) {
                return { blob: data, fileName: getFileNameFromDisposition(headers['content-disposition']) };
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(await getBlobErrorMessage(error.response?.data), { cause: error });

            throw error instanceof Error ? error : new Error("Error no controlado", { cause: error });
        }
    }

    async startWeeklyPlanTask(id: string): Promise<string> {
        try {
            const url = `${this.url}/${id}/start`;
            const { data } = await this.api.post(url);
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

    async endWeeklyPlanTask(id: string, payload: WeeklyPlanTaskEndPayload): Promise<WeeklyPlanTaskEndResult> {
        try {
            const url = `${this.url}/${id}/end`;
            const { data } = await this.api.post(url, payload);
            const response = ApiResponseSchema.safeParse(data);
            const task = WeeklyPlanTaskSchema.safeParse(data['data']);

            if (response.success && task.success) {
                return { message: response.data.message, task: task.data };
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw toEndTaskError(error);

            throw new Error("Error no controlado");
        }
    }

    async updateWeeklyPlanTaskStatus(id: string, payload: WeeklyPlanTaskStatusForm): Promise<WeeklyPlanTaskStatusResult> {
        try {
            const url = `${this.url}/${id}/status`;
            const { data } = await this.api.patch(url, payload);
            const response = ApiResponseSchema.safeParse(data);
            const task = WeeklyPlanTaskSchema.safeParse(data['data']);

            if (response.success && task.success) {
                return { message: response.data.message, task: task.data };
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }

    async getPackingMaterialItemsByTaskId(id: string): Promise<WeeklyPlanTaskPackingMaterialItem[]> {
        try {
            const url = `${this.url}/${id}/packingMaterialItems`
            const { data } = await this.api.get(url);
            const response = z.array(WeeklyPlanTaskPackingMaterialItemSchema).safeParse(data['data']);

            if (response.success) {
                return response.data;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }

    async getPackingMaterialReturnItemsByTaskId(id: string): Promise<PackingMaterialReturnItem[]> {
        try {
            const url = `${this.url}/${id}/packingMaterialReturnItems`;
            const { data } = await this.api.get(url);
            const response = z.array(PackingMaterialReturnItemSchema).safeParse(data['data']);

            if (response.success) {
                return response.data;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }

    async createPackingMaterialReturn(id: string, payload: PackingMaterialReturnForm): Promise<string> {
        try {
            const url = `${this.url}/${id}/packingMaterialReturn`;
            const formData = buildPackingMaterialReturnFormData(payload);
            const { data } = await this.api.post(url, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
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

    async assignOperationDateToTasks(payload: AssignOperationDateForm): Promise<string> {
        try {
            const url = `${this.url}/assignOperationDate`
            const { data } = await this.api.post(url, payload);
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

    async splitWeeklyPlanTask(payload: SplitWeeklyPlanTaskForm): Promise<string> {
        try {
            const url = `${this.url}/splitTask`
            const { data } = await this.api.post(url, payload);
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

    async createWeeklyPlanTask(payload: WeeklyPlanTaskCreateForm): Promise<string> {
        try {
            const { data } = await this.api.post(this.url, payload);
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

    async getWeeklyPlanTasks(limit: string, page: string, filters?: WeeklyPlanTaskFilters): Promise<PaginatedWeeklyPlanTasks> {
        try {
            const params = setQueryParams({ limit, page, ...filters });
            const url = `${this.url}?${params.toString()}`;
            const { data } = await this.api.get(url);
            const response = PaginatedWeeklyPlanTasksSchema.safeParse(data);

            if (response.success) {
                return response.data;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }

    async getWeeklyPlanTaskById(id: string): Promise<WeeklyPlanTask> {
        try {
            const url = `${this.url}/${id}`;
            const { data } = await this.api.get(url);
            const response = WeeklyPlanTaskSchema.safeParse(data['data']);

            if (response.success) {
                return response.data;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }

    async updateWeeklyPlanTaskById(id: string, payload: WeeklyPlanTaskUpdateForm): Promise<string> {
        try {
            const url = `${this.url}/${id}`;
            const { data } = await this.api.put(url, payload);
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

    async deleteWeeklyPlanTaskById(id: string): Promise<string> {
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
