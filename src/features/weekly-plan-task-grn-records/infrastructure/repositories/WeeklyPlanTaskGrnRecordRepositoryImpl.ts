import type { GrnRecordCreatePayload, WeeklyPlanTaskGrnRecord, WeeklyPlanTaskGrnRecordDatasource, WeeklyPlanTaskGrnRecordRepository } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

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
}
