import type { WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export const WEEKLY_PLAN_TASK_PRODUCTION_CONTROL_PERMISSION = 'weekly-plan-tasks.production-control' as const;

export const getWeeklyPlanTaskProductionControlFileName = (task: Pick<WeeklyPlanTask, 'line_name' | 'operation_date_string'>) =>
    `Control de Producción ${task.line_name} ${task.operation_date_string}.xlsx`;
