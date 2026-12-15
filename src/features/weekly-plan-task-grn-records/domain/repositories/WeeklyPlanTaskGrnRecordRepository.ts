import type { GrnClosingPayload, GrnRecordCreatePayload, GrnRecordUpdatePayload, WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export abstract class WeeklyPlanTaskGrnRecordRepository {
    abstract createGrnRecord(payload: GrnRecordCreatePayload): Promise<WeeklyPlanTaskGrnRecord>;
    abstract getGrnRecords(weeklyPlanTaskId: string): Promise<WeeklyPlanTaskGrnRecord[]>;
    abstract getGrnRecordById(id: string): Promise<WeeklyPlanTaskGrnRecord>;
    abstract updateGrnRecordById(id: string, payload: GrnRecordUpdatePayload): Promise<string>;
    abstract closeGrnRecordById(id: string, payload: GrnClosingPayload): Promise<string>;
    abstract deleteGrnRecordById(id: string): Promise<string>;
}
