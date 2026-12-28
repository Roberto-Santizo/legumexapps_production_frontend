import type { ExportedFile } from "@/features/shared/shared";
import type { WeeklyPlanTaskDatasource, WeeklyPlanTask, WeeklyPlanTaskCreateForm, WeeklyPlanTaskUpdateForm, WeeklyPlanTaskRepository, PaginatedWeeklyPlanTasks, AssignOperationDateForm, SplitWeeklyPlanTaskForm, WeeklyPlanTaskPackingMaterialItem, WeeklyPlanTaskFilters, WeeklyPlanTaskEndPayload, WeeklyPlanTaskEndResult, WeeklyPlanTaskStatusForm, WeeklyPlanTaskStatusResult, PackingMaterialReturnItem, PackingMaterialReturnForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export class WeeklyPlanTaskRepositoryImpl implements WeeklyPlanTaskRepository {
    constructor(private datasource: WeeklyPlanTaskDatasource) { }

    exportWeeklyPlanTaskTemplate(id: string): Promise<ExportedFile> {
        return this.datasource.exportWeeklyPlanTaskTemplate(id);
    }

    startWeeklyPlanTask(id: string): Promise<string> {
        return this.datasource.startWeeklyPlanTask(id);
    }

    endWeeklyPlanTask(id: string, payload: WeeklyPlanTaskEndPayload): Promise<WeeklyPlanTaskEndResult> {
        return this.datasource.endWeeklyPlanTask(id, payload);
    }

    updateWeeklyPlanTaskStatus(id: string, payload: WeeklyPlanTaskStatusForm): Promise<WeeklyPlanTaskStatusResult> {
        return this.datasource.updateWeeklyPlanTaskStatus(id, payload);
    }

    getPackingMaterialItemsByTaskId(id: string): Promise<WeeklyPlanTaskPackingMaterialItem[]> {
        return this.datasource.getPackingMaterialItemsByTaskId(id);
    }

    getPackingMaterialReturnItemsByTaskId(id: string): Promise<PackingMaterialReturnItem[]> {
        return this.datasource.getPackingMaterialReturnItemsByTaskId(id);
    }

    createPackingMaterialReturn(id: string, payload: PackingMaterialReturnForm): Promise<string> {
        return this.datasource.createPackingMaterialReturn(id, payload);
    }

    assignOperationDateToTasks(payload: AssignOperationDateForm): Promise<string> {
        return this.datasource.assignOperationDateToTasks(payload);
    }

    splitWeeklyPlanTask(payload: SplitWeeklyPlanTaskForm): Promise<string> {
        return this.datasource.splitWeeklyPlanTask(payload);
    }

    createWeeklyPlanTask(payload: WeeklyPlanTaskCreateForm): Promise<string> {
        return this.datasource.createWeeklyPlanTask(payload);
    }

    getWeeklyPlanTasks(limit: string, page: string, filters?: WeeklyPlanTaskFilters): Promise<PaginatedWeeklyPlanTasks> {
        return this.datasource.getWeeklyPlanTasks(limit, page, filters);
    }

    getWeeklyPlanTaskById(id: string): Promise<WeeklyPlanTask> {
        return this.datasource.getWeeklyPlanTaskById(id)
    }

    updateWeeklyPlanTaskById(id: string, payload: WeeklyPlanTaskUpdateForm): Promise<string> {
        return this.datasource.updateWeeklyPlanTaskById(id, payload)
    }

    deleteWeeklyPlanTaskById(id: string): Promise<string> {
        return this.datasource.deleteWeeklyPlanTaskById(id)
    }
}
