import { MessagesSquare } from "lucide-react";
import { ASSISTANT_EXAMPLE_GROUPS, AssistantExampleGroupRow } from "@/features/weekly-plan-task-assistant/weekly-plan-task-assistant";

type Props = {
    onPick: (question: string) => void;
    disabled?: boolean;
};

export function AssistantEmptyState({ onPick, disabled = false }: Props) {
    return (
        <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
            <div className="flex items-start gap-4">
                <span className="hidden size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand sm:flex">
                    <MessagesSquare className="size-5" />
                </span>

                <div>
                    <h2 className="text-[19px] sm:text-[22px] font-semibold tracking-tight text-ink [text-wrap:balance]">¿Qué quieres saber de las tareas del plan?</h2>
                    <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink-muted">
                        Acota cada pregunta a una tarea, un plan, una semana con su año o un rango de fechas. El asistente solo consulta; no modifica tareas ni tomas.
                    </p>
                </div>
            </div>

            <div className="mt-6 overflow-hidden sm:mt-8 rounded-xl border border-line">
                {ASSISTANT_EXAMPLE_GROUPS.map((group, index) => (
                    <AssistantExampleGroupRow
                        key={group.family}
                        group={group}
                        onPick={onPick}
                        disabled={disabled}
                        first={index === 0}
                    />
                ))}
            </div>
        </div>
    )
}
