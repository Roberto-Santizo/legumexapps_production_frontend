import type { WeeklyPlanTaskStatus } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export type TaskStatusOption = {
    value: WeeklyPlanTaskStatus;
    label: string;
}

export const TASK_STATUS_OPTIONS: TaskStatusOption[] = [
    { value: 1, label: 'Pendiente Entrega Material de Empaque' },
    { value: 2, label: 'Lista para confirmación de asignaciones' },
    { value: 3, label: 'Lista para ejecución' },
    { value: 4, label: 'En Progreso' },
    { value: 5, label: 'Finalizada' }
];
