import { z } from "zod";

export const DashboardProductionTotalsSchema = z.object({
    tasks_count: z.number(),
    finished_tasks: z.number(),
    planned_boxes: z.number(),
    produced_boxes: z.number(),
    boxes_progress_pct: z.number().nullable(),
    planned_pounds: z.number(),
    recorded_pounds: z.number(),
    pounds_progress_pct: z.number().nullable()
});

export const DashboardTotalsSchema = DashboardProductionTotalsSchema.extend({
    in_progress_tasks: z.number(),
    planned_pallets: z.number(),
    produced_pallets: z.number(),
    waste_pounds: z.number(),
    planned_hours: z.number(),
    finished_planned_hours: z.number(),
    actual_hours: z.number(),
    hours_efficiency_pct: z.number().nullable(),
    timeout_hours: z.number()
});

export const DashboardStatusCountSchema = z.object({
    status: z.number(),
    status_message: z.string(),
    tasks_count: z.number()
});

export const DashboardSummarySchema = DashboardTotalsSchema.extend({
    by_status: z.array(DashboardStatusCountSchema)
});

export const DashboardLineSchema = DashboardTotalsSchema.extend({
    line_id: z.number(),
    line_code: z.string(),
    line_name: z.string()
});

export const DashboardLinesSchema = z.array(DashboardLineSchema);

export const DashboardTimeoutReasonSchema = z.object({
    timeout_id: z.number(),
    timeout_name: z.string().nullable(),
    timeouts_count: z.number(),
    hours: z.number()
});

export const DashboardTimeoutLineSchema = z.object({
    line_id: z.number().nullable(),
    line_code: z.string().nullable(),
    line_name: z.string().nullable(),
    timeouts_count: z.number(),
    hours: z.number()
});

export const DashboardOpenTimeoutSchema = z.object({
    id: z.number(),
    weekly_plan_task_id: z.number(),
    line_code: z.string().nullable(),
    line_name: z.string().nullable(),
    sku_code: z.string().nullable(),
    timeout_name: z.string().nullable(),
    start_date: z.string().nullable(),
    elapsed_hours: z.number(),
    observation: z.string().nullable()
});

export const DashboardTimeoutsSchema = z.object({
    timeouts_count: z.number(),
    total_hours: z.number(),
    open_count: z.number(),
    by_reason: z.array(DashboardTimeoutReasonSchema),
    by_line: z.array(DashboardTimeoutLineSchema),
    open: z.array(DashboardOpenTimeoutSchema)
});

export const DashboardDailyTrendDaySchema = DashboardProductionTotalsSchema.extend({
    date: z.string(),
    planned_hours: z.number(),
    actual_hours: z.number()
});

export const DashboardDailyTrendSchema = z.array(DashboardDailyTrendDaySchema);

export const DashboardClientSkuSchema = DashboardProductionTotalsSchema.extend({
    sku_id: z.number(),
    sku_code: z.string(),
    product_name: z.string()
});

export const DashboardClientSchema = DashboardProductionTotalsSchema.extend({
    client_id: z.number().nullable(),
    client_name: z.string().nullable(),
    skus: z.array(DashboardClientSkuSchema)
});

export const DashboardClientsSchema = z.array(DashboardClientSchema);
