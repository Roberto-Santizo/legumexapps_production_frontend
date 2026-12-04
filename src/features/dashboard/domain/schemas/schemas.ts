import { z } from "zod";

export const DashboardWeekRefSchema = z.object({
    weekly_plan_id: z.number(),
    week: z.number(),
    year: z.number()
});

export const DashboardTaskOpenTimeoutSchema = z.object({
    id: z.number(),
    timeout_name: z.string().nullable(),
    start_date: z.string().nullable(),
    elapsed_hours: z.number().nullable()
});

const DashboardTaskBaseSchema = z.object({
    id: z.number(),
    operation_date: z.string().nullable(),
    line_id: z.number(),
    line_code: z.string(),
    line_name: z.string(),
    sku_code: z.string(),
    product_name: z.string(),
    client_name: z.string().nullable(),
    boxes: z.number(),
    planned_hours: z.number(),
    recorded_pounds: z.number(),
    start_date: z.string().nullable()
});

export const DashboardInProgressTaskSchema = DashboardTaskBaseSchema.extend({
    elapsed_hours: z.number().nullable(),
    hours_progress_pct: z.number().nullable(),
    planned_pounds: z.number(),
    pounds_progress_pct: z.number().nullable(),
    open_timeout: DashboardTaskOpenTimeoutSchema.nullable()
});

export const DashboardInProgressTasksSchema = z.object({
    tasks_count: z.number(),
    lines_count: z.number(),
    open_timeouts_count: z.number(),
    planned_boxes: z.number(),
    planned_hours: z.number(),
    planned_pounds: z.number(),
    recorded_pounds: z.number(),
    pounds_progress_pct: z.number().nullable(),
    tasks: z.array(DashboardInProgressTaskSchema)
});

export const DashboardFinishedTaskSchema = DashboardTaskBaseSchema.extend({
    produced_boxes: z.number(),
    boxes_progress_pct: z.number().nullable(),
    waste_pounds: z.number(),
    actual_hours: z.number().nullable(),
    hours_efficiency_pct: z.number().nullable(),
    timeout_hours: z.number(),
    end_date: z.string().nullable()
});

export const DashboardFinishedDaySchema = z.object({
    date: z.string(),
    finished_tasks: z.number(),
    produced_boxes: z.number()
});

export const DashboardWeeklyFinishedTasksSchema = DashboardWeekRefSchema.extend({
    finished_tasks: z.number(),
    planned_boxes: z.number(),
    produced_boxes: z.number(),
    boxes_progress_pct: z.number().nullable(),
    produced_pallets: z.number(),
    recorded_pounds: z.number(),
    waste_pounds: z.number(),
    planned_hours: z.number(),
    actual_hours: z.number(),
    hours_efficiency_pct: z.number().nullable(),
    timeout_hours: z.number(),
    by_day: z.array(DashboardFinishedDaySchema),
    tasks: z.array(DashboardFinishedTaskSchema)
});

export const DashboardComplianceSchema = z.object({
    scheduled_tasks: z.number(),
    finished_tasks: z.number(),
    in_progress_tasks: z.number(),
    pending_tasks: z.number(),
    tasks_compliance_pct: z.number().nullable(),
    scheduled_boxes: z.number(),
    finished_boxes: z.number(),
    boxes_compliance_pct: z.number().nullable()
});

export const DashboardLineComplianceSchema = DashboardComplianceSchema.extend({
    line_id: z.number(),
    line_code: z.string(),
    line_name: z.string()
});

export const DashboardWeeklyLineComplianceSchema = DashboardWeekRefSchema.extend({
    ...DashboardComplianceSchema.shape,
    lines: z.array(DashboardLineComplianceSchema)
});
