import type { DraftWeeklyPlan, DraftWeeklyPlanDatasource, DraftWeeklyPlanForm, DraftWeeklyPlanRepository, PaginatedDraftWeeklyPlans, DraftWeeklyPlanFilters } from "@/features/draft-weekly-plans/draft-weekly-plans";
import type { BarChartDatum, ExportedFile } from "@/features/shared/shared";

export class DraftWeeklyPlanRepositoryImpl implements DraftWeeklyPlanRepository {
    constructor(private datasource: DraftWeeklyPlanDatasource) { }

    confirmDraftWeeklyPlan(id: string): Promise<string> {
        return this.datasource.confirmDraftWeeklyPlan(id);
    }

    exportDraftWeeklyPlanTasks(id: string): Promise<ExportedFile> {
        return this.datasource.exportDraftWeeklyPlanTasks(id);
    }

    getPackingMaterialNecessityById(id: string): Promise<BarChartDatum[]> {
        return this.datasource.getPackingMaterialNecessityById(id);
    }
    
    getRawNecessityById(id: string): Promise<BarChartDatum[]> {
        return this.datasource.getRawNecessityById(id);
    }

    getHoursPerLineByDraftWeeklyPlanId(id: string): Promise<BarChartDatum[]> {
        return this.datasource.getHoursPerLineByDraftWeeklyPlanId(id);
    }

    createDraftWeeklyPlan(payload: DraftWeeklyPlanForm): Promise<string> {
        return this.datasource.createDraftWeeklyPlan(payload);
    }

    getDraftWeeklyPlans(limit: string, page: string, filters?: DraftWeeklyPlanFilters): Promise<PaginatedDraftWeeklyPlans> {
        return this.datasource.getDraftWeeklyPlans(limit, page, filters);
    }

    getDraftWeeklyPlanById(id: string): Promise<DraftWeeklyPlan> {
        return this.datasource.getDraftWeeklyPlanById(id)
    }

    updateDraftWeeklyPlanById(id: string, payload: DraftWeeklyPlanForm): Promise<string> {
        return this.datasource.updateDraftWeeklyPlanById(id, payload)
    }

    deleteDraftWeeklyPlanById(id: string): Promise<string> {
        return this.datasource.deleteDraftWeeklyPlanById(id)
    }
}
