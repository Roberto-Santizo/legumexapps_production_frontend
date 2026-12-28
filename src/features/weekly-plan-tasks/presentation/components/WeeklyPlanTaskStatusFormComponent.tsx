import { CustomFilledButton } from "@/features/shared/shared";
import { getTaskStatusChangeWarnings, TASK_STATUS_OPTIONS, WeeklyPlanTaskStatusOption, WeeklyPlanTaskStatusWarnings, type WeeklyPlanTask, type WeeklyPlanTaskStatus, type WeeklyPlanTaskStatusForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { useState, type FormEvent } from "react";

type Props = {
    task: WeeklyPlanTask;
    isUpdating: boolean;
    onSubmit: (form: WeeklyPlanTaskStatusForm) => void;
}

export function WeeklyPlanTaskStatusFormComponent({ task, isUpdating, onSubmit }: Props) {
    const [status, setStatus] = useState<WeeklyPlanTaskStatus | null>(null);
    const hasChanged = status !== null && status !== task.status;
    const warnings = hasChanged ? getTaskStatusChangeWarnings(task, status) : [];

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (hasChanged) onSubmit({ status });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <p className="text-sm font-semibold text-ink">{task.sku_code} · {task.line_name}</p>
                <p className="mt-1 text-[13px] text-ink-muted">Corrección manual: solo cambia el estado. Las fechas, la producción y el personal quedan igual.</p>
            </div>

            <fieldset className="space-y-2">
                <legend className="sr-only">Nuevo estado</legend>
                {TASK_STATUS_OPTIONS.map(option => (
                    <WeeklyPlanTaskStatusOption
                        key={option.value}
                        option={option}
                        selected={option.value === (status ?? task.status)}
                        current={option.value === task.status}
                        disabled={isUpdating}
                        onSelect={() => setStatus(option.value)}
                    />
                ))}
            </fieldset>

            <WeeklyPlanTaskStatusWarnings warnings={warnings} />

            <CustomFilledButton type="submit" label="Cambiar Estado" disabled={isUpdating || !hasChanged} isLoading={isUpdating} fullWitdh />
        </form>
    )
}
