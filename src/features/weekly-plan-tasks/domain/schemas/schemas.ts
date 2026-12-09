import { ApiPaginatedResponseSchema } from "@/features/shared/shared";
import { z } from "zod";

export const WeeklyPlanTaskSchema = z.object({
    id: z.number(),
    boxes: z.number(),
    produced_boxes: z.number().nullable(),
    pallets: z.number(),
    produced_pallets: z.number().nullable(),
    hours: z.number(),
    timeout_hours: z.number(),
    open_timeout_id: z.number().nullable(),
    weighed_pounds: z.number().nullable(),
    waste_pounds: z.number().nullable(),
    recorded_pounds: z.number(),
    planned_pounds: z.number(),
    destination: z.string(),
    operation_date: z.string().nullable(),
    operation_date_string: z.string(),
    start_date: z.string().nullable(),
    end_date: z.string().nullable(),
    weekly_plan_id: z.number(),
    line_sku_id: z.number(),
    sku_name: z.string(),
    sku_code: z.string(),
    sku_client: z.string(),
    line_name: z.string(),
    line_code: z.string(),
    status_message: z.string(),
    status: z.number(),
    positions: z.number()
});

export const PaginatedWeeklyPlanTasksSchema = ApiPaginatedResponseSchema.extend({
    data: z.array(WeeklyPlanTaskSchema)
});

export const WeeklyPlanTaskPackingMaterialItemSchema = z.object({
    quantity: z.number(),
    lote: z.string(),
    destination: z.string(),
    packing_material_id: z.number(),
    packing_material_name: z.string(),
    packing_material_code: z.string(),
    items_per_box: z.number()
});

export const PackingMaterialReturnItemSchema = z.object({
    pm_transaction_item_id: z.number(),
    lote: z.string(),
    destination: z.string().nullable(),
    packing_material_id: z.number(),
    packing_material_name: z.string().nullable(),
    packing_material_code: z.string().nullable(),
    delivered_quantity: z.number(),
    quantity: z.number()
});
