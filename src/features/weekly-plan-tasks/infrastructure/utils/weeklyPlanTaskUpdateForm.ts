import { toDateTimeInputValue, toDateTimePayloadValue, type Permission } from "@/features/shared/shared";
import type { WeeklyPlanTask, WeeklyPlanTaskUpdateForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export const WEEKLY_PLAN_TASK_EDIT_PERMISSIONS: Permission[] = ['weekly-plan-tasks.manage', 'weekly-plan-tasks.execute'];

export function toWeeklyPlanTaskUpdateFormValues(task: WeeklyPlanTask): WeeklyPlanTaskUpdateForm {
    const { boxes, produced_boxes, pallets, produced_pallets, hours, weighed_pounds, waste_pounds, destination, operation_date, start_date, end_date, weekly_plan_id, line_sku_id } = task;

    return {
        boxes,
        produced_boxes,
        pallets,
        produced_pallets,
        hours,
        weighed_pounds,
        waste_pounds,
        destination,
        operation_date,
        start_date: toDateTimeInputValue(start_date),
        end_date: toDateTimeInputValue(end_date),
        weekly_plan_id,
        line_sku_id
    };
}

export function toWeeklyPlanTaskUpdatePayload(form: WeeklyPlanTaskUpdateForm): WeeklyPlanTaskUpdateForm {
    return {
        ...form,
        start_date: toDateTimePayloadValue(form.start_date),
        end_date: toDateTimePayloadValue(form.end_date)
    };
}
