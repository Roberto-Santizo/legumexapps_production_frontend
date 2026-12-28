import { TaskStatusIcon } from "@/features/weekly-plans/weekly-plans";
import type { TaskStatusOption } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    option: TaskStatusOption;
    selected: boolean;
    current: boolean;
    disabled: boolean;
    onSelect: () => void;
}

export function WeeklyPlanTaskStatusOption({ option, selected, current, disabled, onSelect }: Props) {
    return (
        <label className={`flex items-center gap-3 rounded-xl border p-3 transition-colors duration-150 has-focus-visible:ring-2 has-focus-visible:ring-brand/20 motion-reduce:transition-none ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"} ${selected ? "border-brand bg-brand-soft/40" : "border-line bg-surface hover:border-line-strong"}`}>
            <input
                type="radio"
                name="task-status"
                value={option.value}
                checked={selected}
                disabled={disabled}
                onChange={onSelect}
                className="sr-only"
            />

            <TaskStatusIcon status={option.value} message={option.label} />

            <span className="min-w-0 flex-1 text-sm font-medium text-ink">{option.label}</span>

            {current && <span className="shrink-0 text-xs text-ink-muted">Estado actual</span>}

            <span aria-hidden="true" className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${selected ? "border-brand" : "border-line-strong"}`}>
                {selected && <span className="size-2 rounded-full bg-brand" />}
            </span>
        </label>
    )
}
