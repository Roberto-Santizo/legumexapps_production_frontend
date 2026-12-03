import type { Permission } from "@/features/shared/shared";
import { localDateTimeInputToUtc, utcToLocalDateTimeInput, type WeeklyPlanTask, type WeeklyPlanTaskUpdateForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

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
        start_date: utcToLocalDateTimeInput(start_date),
        end_date: utcToLocalDateTimeInput(end_date),
        weekly_plan_id,
        line_sku_id
    };
}

export function toWeeklyPlanTaskUpdatePayload(form: WeeklyPlanTaskUpdateForm): WeeklyPlanTaskUpdateForm {
    return {
        ...form,
        start_date: localDateTimeInputToUtc(form.start_date),
        end_date: localDateTimeInputToUtc(form.end_date)
    };
}
