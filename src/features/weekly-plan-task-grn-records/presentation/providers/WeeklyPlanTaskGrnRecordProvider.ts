import type { GrnClosingPayload, GrnRecordCreatePayload, GrnRecordUpdatePayload, WeeklyPlanTaskGrnRecord, WeeklyPlanTaskGrnRecordRepository } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import { WeeklyPlanTaskGrnRecordDatasourceImpl, WeeklyPlanTaskGrnRecordRepositoryImpl } from "@/features/weekly-plan-task-grn-records/infrastructure/infrastructure";
import api from "@/config/http/axios";

export class WeeklyPlanTaskGrnRecordProvider {
    constructor(private repository: WeeklyPlanTaskGrnRecordRepository) { }

    createGrnRecord(payload: GrnRecordCreatePayload): Promise<WeeklyPlanTaskGrnRecord> {
        return this.repository.createGrnRecord(payload);
    }

    getGrnRecords(weeklyPlanTaskId: string): Promise<WeeklyPlanTaskGrnRecord[]> {
        return this.repository.getGrnRecords(weeklyPlanTaskId);
    }

    getGrnRecordById(id: string): Promise<WeeklyPlanTaskGrnRecord> {
        return this.repository.getGrnRecordById(id);
    }

    updateGrnRecordById(id: string, payload: GrnRecordUpdatePayload): Promise<string> {
        return this.repository.updateGrnRecordById(id, payload);
    }

    closeGrnRecordById(id: string, payload: GrnClosingPayload): Promise<string> {
        return this.repository.closeGrnRecordById(id, payload);
    }

    deleteGrnRecordById(id: string): Promise<string> {
        return this.repository.deleteGrnRecordById(id);
    }
}

const datasource = new WeeklyPlanTaskGrnRecordDatasourceImpl(api);
const repository = new WeeklyPlanTaskGrnRecordRepositoryImpl(datasource);
export const weeklyPlanTaskGrnRecordProvider = new WeeklyPlanTaskGrnRecordProvider(repository);
