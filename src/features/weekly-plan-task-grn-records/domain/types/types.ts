import { WeeklyPlanTaskGrnRecordSchema } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import type { z } from "zod";

export type WeeklyPlanTaskGrnRecord = z.infer<typeof WeeklyPlanTaskGrnRecordSchema>;

export type GrnRecordForm = {
    entry_date: string;
    grn: string;
    intake_lbs: string;
    applied_raw_lbs: string;
    observations: string;
}

export type GrnRecordPayload = {
    entry_date: string;
    grn: string;
    intake_lbs: number;
    applied_raw_lbs: number | null;
    observations: string | null;
}

export type GrnRecordCreatePayload = GrnRecordPayload & {
    weekly_plan_task_id: number;
}

export type GrnRecordUpdatePayload = Partial<GrnRecordPayload>;

export type GrnRecordUpdateVariables = {
    id: string;
    payload: GrnRecordUpdatePayload;
}
