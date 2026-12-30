import type { TimeoutsAccess } from "@/features/weekly-plan-task-timeouts/weekly-plan-task-timeouts";

export function getTimeoutsAccess(taskStatus: number, canExecute: boolean): TimeoutsAccess {
    if (!canExecute) return 'none';
    if (taskStatus === 4) return 'full';
    return taskStatus === 5 ? 'dates' : 'none';
}
