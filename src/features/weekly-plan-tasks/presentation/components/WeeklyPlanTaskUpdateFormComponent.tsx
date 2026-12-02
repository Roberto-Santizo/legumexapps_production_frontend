import { usePermissions } from "@/features/shared/shared";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import { WEEKLY_PLAN_TASK_EDIT_PERMISSIONS, WeeklyPlanTaskExecutionFields, WeeklyPlanTaskPlanningFields, type WeeklyPlanTaskUpdateForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    register: UseFormRegister<WeeklyPlanTaskUpdateForm>;
    errors: FieldErrors<WeeklyPlanTaskUpdateForm>;
    control: Control<WeeklyPlanTaskUpdateForm>;
}

export function WeeklyPlanTaskUpdateFormComponent({ register, errors, control }: Props) {
    const { hasPermission } = usePermissions();
    const canEditPlanning = hasPermission(WEEKLY_PLAN_TASK_EDIT_PERMISSIONS);
    const canEditExecution = hasPermission('weekly-plan-tasks.execute');

    return (
        <>
            {canEditPlanning && <WeeklyPlanTaskPlanningFields register={register} errors={errors} control={control} />}
            {canEditExecution && <WeeklyPlanTaskExecutionFields register={register} errors={errors} />}
        </>
    )
}
