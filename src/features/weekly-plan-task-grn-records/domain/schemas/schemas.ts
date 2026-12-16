import { ApiResponseSchema } from "@/features/shared/shared";
import { WeeklyPlanTaskProductRecordSchema } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import { z } from "zod";

export const WeeklyPlanTaskGrnRecordSchema = z.object({
    id: z.number(),
    weekly_plan_task_id: z.number(),
    entry_date: z.string().nullable(),
    grn: z.string().nullable(),
    intake_lbs: z.number().nullable(),
    applied_raw_lbs: z.number().nullable(),
    grn_balance: z.number().nullable(),
    trimmed_lbs: z.number().nullable(),
    rejected_lbs: z.number().nullable(),
    packed_lbs: z.number().nullable(),
    recovery_pct: z.number().nullable(),
    rejection_pct: z.number().nullable(),
    observations: z.string().nullable(),
    is_closed: z.boolean(),
    closed_at: z.string().nullable(),
    closed_by: z.number().nullable(),
    closed_by_name: z.string().nullable(),
    start_time: z.string(),
    user_id: z.number(),
    user_name: z.string(),
    products: z.lazy(() => z.array(WeeklyPlanTaskProductRecordSchema)),
    created_at: z.string(),
    updated_at: z.string()
});

export const WeeklyPlanTaskGrnRecordsResponseSchema = ApiResponseSchema.extend({
    data: z.array(WeeklyPlanTaskGrnRecordSchema)
});
