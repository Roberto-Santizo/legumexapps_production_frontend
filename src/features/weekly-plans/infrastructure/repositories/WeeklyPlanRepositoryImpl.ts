import type { ExportedFile } from "@/features/shared/shared";
import type { WeeklyPlanDatasource, WeeklyPlan, WeeklyPlanForm, WeeklyPlanRepository, PaginatedWeeklyPlans, CalendarEventItem, WeeklyPlanSummaryByDate, WeeklyPlanFilters } from "@/features/weekly-plans/weekly-plans";

export class WeeklyPlanRepositoryImpl implements WeeklyPlanRepository {
    constructor(private datasource: WeeklyPlanDatasource) { }

    exportWeeklyPlanTasks(id: string): Promise<ExportedFile> {
        return this.datasource.exportWeeklyPlanTasks(id);
    }

    exportWeeklyPlanPackingMaterialItems(id: string): Promise<ExportedFile> {
        return this.datasource.exportWeeklyPlanPackingMaterialItems(id);
    }

    getWeeklyPlanSummaryByDate(id: string, date: string): Promise<WeeklyPlanSummaryByDate[]> {
        return this.datasource.getWeeklyPlanSummaryByDate(id, date);
    }

    getWeeklyPlanTasksForCalendarById(id: string): Promise<CalendarEventItem[]> {
        return this.datasource.getWeeklyPlanTasksForCalendarById(id);
    }

    createWeeklyPlan(payload: WeeklyPlanForm): Promise<string> {
        return this.datasource.createWeeklyPlan(payload);
    }

    getWeeklyPlans(limit: string, page: string, filters?: WeeklyPlanFilters): Promise<PaginatedWeeklyPlans> {
        return this.datasource.getWeeklyPlans(limit, page, filters);
    }

    getWeeklyPlanById(id: string): Promise<WeeklyPlan> {
        return this.datasource.getWeeklyPlanById(id)
    }

    updateWeeklyPlanById(id: string, payload: WeeklyPlanForm): Promise<string> {
        return this.datasource.updateWeeklyPlanById(id, payload)
    }

    deleteWeeklyPlanById(id: string): Promise<string> {
        return this.datasource.deleteWeeklyPlanById(id)
    }
}
