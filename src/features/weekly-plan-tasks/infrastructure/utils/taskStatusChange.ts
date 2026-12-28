import type { QueryClient } from "@tanstack/react-query";
import { replaceTask, type PaginatedWeeklyPlanTasks, type WeeklyPlanTask, type WeeklyPlanTaskStatus } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export const WEEKLY_PLAN_TASK_UPDATE_STATUS_PERMISSION = 'weekly-plan-tasks.update-status' as const;

const TASK_LIST_QUERY_KEYS = ['getWeeklyPlanTasksByDate', 'getWeeklyPlanTasksByLineDate', 'getWeeklyPlanTasks', 'getWeeklyPlanTasksDrawer'];

const TASK_AGGREGATE_QUERY_KEYS = ['getWeeklyPlanTasksForCalendarById', 'getWeeklyPlanSummaryByDate', 'getDashboard'];

type StatusChangeTask = Pick<WeeklyPlanTask, 'status' | 'start_date' | 'end_date' | 'open_timeout_id'>;

export function getTaskStatusChangeWarnings(task: StatusChangeTask, nextStatus: WeeklyPlanTaskStatus): string[] {
    if (task.status === nextStatus) return [];

    const warnings: string[] = [];

    if (task.status === 4 && task.open_timeout_id !== null) {
        warnings.push('Hay un tiempo muerto abierto. No se podrá cerrar hasta que la tarea vuelva a En Progreso.');
    }

    if (nextStatus === 2) {
        warnings.push('Si la tarea ya tiene personal asignado, no se podrá volver a confirmar.');
    }

    if (nextStatus === 4 && task.start_date === null) {
        warnings.push('La hora de inicio no se registrará. Para registrarla, usa «Iniciar Tarea».');
    }

    if (nextStatus === 5 && task.end_date === null) {
        warnings.push('La hora de fin y la producción no se registrarán. Para registrarlas, usa «Cerrar Tarea».');
    }

    return warnings;
}

export function invalidateTaskStatusQueries(queryClient: QueryClient) {
    [...TASK_LIST_QUERY_KEYS, ...TASK_AGGREGATE_QUERY_KEYS].forEach((key) => queryClient.invalidateQueries({ queryKey: [key] }));
}

export function syncTaskStatusQueries(queryClient: QueryClient, task: WeeklyPlanTask) {
    queryClient.setQueryData(['getWeeklyPlanTaskById', String(task.id)], task);
    TASK_LIST_QUERY_KEYS.forEach((key) => queryClient.setQueriesData<PaginatedWeeklyPlanTasks>({ queryKey: [key] }, (list) => replaceTask(list, task)));
    invalidateTaskStatusQueries(queryClient);
}
