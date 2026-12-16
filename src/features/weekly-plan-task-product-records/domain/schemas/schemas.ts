import { PalletValueSchema } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { z } from "zod";

export const WeeklyPlanTaskProductRecordSchema = z.object({
    id: z.number(),
    weekly_plan_task_grn_record_id: z.number(),
    weekly_plan_task_id: z.number(),
    raw_material_id: z.number(),
    raw_material_code: z.string(),
    raw_material_name: z.string(),
    gross_weight: z.number().nullable(),
    recipient_id: z.number().nullable(),
    recipient_name: z.string().nullable(),
    recipient_weight: z.number().nullable(),
    recipient_qty: z.number().nullable(),
    net_weight: z.number().nullable(),
    extra_values: z.preprocess(
        (value) => Array.isArray(value) || value === null ? {} : value,
        z.record(z.string(), PalletValueSchema)
    ),
    user_id: z.number(),
    user_name: z.string(),
    created_at: z.string(),
    updated_at: z.string()
});
