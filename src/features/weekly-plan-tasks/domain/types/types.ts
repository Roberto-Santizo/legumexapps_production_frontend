import { WeeklyPlanTaskSchema, PaginatedWeeklyPlanTasksSchema, WeeklyPlanTaskPackingMaterialItemSchema, PackingMaterialReturnItemSchema } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import type { PackingMaterialTransactionCreateForm } from "@/features/packing-material-transactions/packing-material-transactions";
import type { z } from "zod";

export type PaginatedWeeklyPlanTasks = z.infer<typeof PaginatedWeeklyPlanTasksSchema>;
export type WeeklyPlanTask = z.infer<typeof WeeklyPlanTaskSchema>;
export type WeeklyPlanTaskPackingMaterialItem = z.infer<typeof WeeklyPlanTaskPackingMaterialItemSchema>;

export type WeeklyPlanTaskCreateForm = {
    boxes: number;
    destination: string;
    operation_date: string | null;
    weekly_plan_id: number;
    line_sku_id: number;
}

export type WeeklyPlanTaskUpdateForm = {
    boxes: number;
    produced_boxes: number | null;
    pallets: number;
    produced_pallets: number | null;
    hours: number;
    weighed_pounds: number | null;
    waste_pounds: number | null;
    destination: string;
    operation_date: string | null;
    start_date: string | null;
    end_date: string | null;
    weekly_plan_id: number;
    line_sku_id: number;
}

export type AssignOperationDateForm = {
    tasksIds: string[];
    operation_date: string;
}

export type SplitWeeklyPlanTaskPortion = {
    boxes: number;
    operation_date: string;
}

export type SplitWeeklyPlanTaskForm = {
    task_id: number;
    portions: SplitWeeklyPlanTaskPortion[];
}

export type WeeklyPlanTaskEndForm = {
    waste_pounds: number;
}

export type WeeklyPlanTaskEndPayload = Omit<WeeklyPlanTaskEndForm, 'waste_pounds'> & {
    waste_pounds?: number | null;
}

export type WeeklyPlanTaskEndResult = {
    message: string;
    task: WeeklyPlanTask;
}

export type WeeklyPlanTaskStatus = 1 | 2 | 3 | 4 | 5;

export type WeeklyPlanTaskStatusForm = {
    status: WeeklyPlanTaskStatus;
}

export type WeeklyPlanTaskStatusResult = {
    message: string;
    task: WeeklyPlanTask;
}

export type WeeklyPlanTaskErrorResponse = {
    message: string;
    errors?: Record<string, string[]>;
}

export type PackingMaterialItemsByTaskDeliveryForm = Omit<PackingMaterialTransactionCreateForm, 'weekly_plan_task_id'>;

export type PackingMaterialReturnItem = z.infer<typeof PackingMaterialReturnItemSchema>;

export type PackingMaterialReturnItemForm = {
    quantity: number;
    lote: string;
    destination: string | null;
    packing_material_id: number;
}

export type PackingMaterialReturnForm = {
    reference: string;
    responsable: string;
    observations: string;
    responsable_signature: File | null;
    user_signature: File | null;
    items: PackingMaterialReturnItemForm[];
}
