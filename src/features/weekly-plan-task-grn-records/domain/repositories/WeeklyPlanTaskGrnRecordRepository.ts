import type { GrnRecordCreatePayload, WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export abstract class WeeklyPlanTaskGrnRecordRepository {
    abstract createGrnRecord(payload: GrnRecordCreatePayload): Promise<WeeklyPlanTaskGrnRecord>;
    abstract getGrnRecords(weeklyPlanTaskId: string): Promise<WeeklyPlanTaskGrnRecord[]>;
    abstract getGrnRecordById(id: string): Promise<WeeklyPlanTaskGrnRecord>;
}
