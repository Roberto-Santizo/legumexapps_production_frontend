import { getStaffModeDescription } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    status: number;
}

export function WeeklyPlanTaskStaffHeader({ status }: Props) {
    return <p className="max-w-3xl text-sm text-ink-muted">{getStaffModeDescription(status)}</p>
}
