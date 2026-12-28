import type { ExportedFile } from "@/features/shared/shared";
import type { WeeklyPlanTask, WeeklyPlanTaskCreateForm, WeeklyPlanTaskUpdateForm, PaginatedWeeklyPlanTasks, AssignOperationDateForm, SplitWeeklyPlanTaskForm, WeeklyPlanTaskPackingMaterialItem, WeeklyPlanTaskFilters, WeeklyPlanTaskEndPayload, WeeklyPlanTaskEndResult, WeeklyPlanTaskStatusForm, WeeklyPlanTaskStatusResult, PackingMaterialReturnItem, PackingMaterialReturnForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export abstract class WeeklyPlanTaskDatasource {
    abstract createWeeklyPlanTask(payload: WeeklyPlanTaskCreateForm): Promise<string>;
    abstract getWeeklyPlanTasks(limit: string, page: string, filters?: WeeklyPlanTaskFilters): Promise<PaginatedWeeklyPlanTasks>;
    abstract getWeeklyPlanTaskById(id: string): Promise<WeeklyPlanTask>;
    abstract updateWeeklyPlanTaskById(id: string, payload: WeeklyPlanTaskUpdateForm): Promise<string>;
    abstract deleteWeeklyPlanTaskById(id: string): Promise<string>;

    abstract assignOperationDateToTasks(payload: AssignOperationDateForm): Promise<string>;
    abstract splitWeeklyPlanTask(payload: SplitWeeklyPlanTaskForm): Promise<string>;

    abstract getPackingMaterialItemsByTaskId(id: string): Promise<WeeklyPlanTaskPackingMaterialItem[]>;
    abstract getPackingMaterialReturnItemsByTaskId(id: string): Promise<PackingMaterialReturnItem[]>;
    abstract createPackingMaterialReturn(id: string, payload: PackingMaterialReturnForm): Promise<string>;

    abstract startWeeklyPlanTask(id: string): Promise<string>;
    abstract endWeeklyPlanTask(id: string, payload: WeeklyPlanTaskEndPayload): Promise<WeeklyPlanTaskEndResult>;
    abstract updateWeeklyPlanTaskStatus(id: string, payload: WeeklyPlanTaskStatusForm): Promise<WeeklyPlanTaskStatusResult>;

    abstract exportWeeklyPlanTaskTemplate(id: string): Promise<ExportedFile>;
}
