import type { GrnClosingPayload, GrnRecordCreatePayload, GrnRecordUpdatePayload, WeeklyPlanTaskGrnRecord, WeeklyPlanTaskGrnRecordDatasource, WeeklyPlanTaskGrnRecordRepository } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export class WeeklyPlanTaskGrnRecordRepositoryImpl implements WeeklyPlanTaskGrnRecordRepository {
    constructor(private datasource: WeeklyPlanTaskGrnRecordDatasource) { }

    createGrnRecord(payload: GrnRecordCreatePayload): Promise<WeeklyPlanTaskGrnRecord> {
        return this.datasource.createGrnRecord(payload);
    }

    getGrnRecords(weeklyPlanTaskId: string): Promise<WeeklyPlanTaskGrnRecord[]> {
        return this.datasource.getGrnRecords(weeklyPlanTaskId);
    }

    getGrnRecordById(id: string): Promise<WeeklyPlanTaskGrnRecord> {
        return this.datasource.getGrnRecordById(id);
    }

    updateGrnRecordById(id: string, payload: GrnRecordUpdatePayload): Promise<string> {
        return this.datasource.updateGrnRecordById(id, payload);
    }

    closeGrnRecordById(id: string, payload: GrnClosingPayload): Promise<string> {
        return this.datasource.closeGrnRecordById(id, payload);
    }

    deleteGrnRecordById(id: string): Promise<string> {
        return this.datasource.deleteGrnRecordById(id);
    }
}
