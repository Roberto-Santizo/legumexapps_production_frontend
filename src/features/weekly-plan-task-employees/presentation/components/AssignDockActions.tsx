import { useState, type ReactNode } from "react";
import { ArrowLeftRightIcon, Undo2Icon, UserMinusIcon } from "lucide-react";
import { EmployeePicker, TouchSheet, type BoardCard, type BoardCardActions } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    card: BoardCard;
    actions: BoardCardActions;
    onDone: () => void;
}

function DockAction({ label, icon, tone = 'text-ink', onClick }: { label: string; icon: ReactNode; tone?: string; onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`inline-flex min-h-12 cursor-pointer touch-manipulation items-center gap-2 rounded-xl border border-line-strong bg-surface px-3.5 text-sm font-semibold active:bg-canvas focus-visible:outline-2 focus-visible:outline-brand ${tone}`}
        >
            {icon}
            {label}
        </button>
    )
}

export function AssignDockActions({ card, actions, onDone }: Props) {
    const [replacing, setReplacing] = useState(false);
    const { onRemove, onReplace, onUndoReplace, getReplacementOptions, isLoadingOptions = false } = actions;

    const handleReplace = ([employeeId]: string[]) => {
        setReplacing(false);
        onReplace?.(card.key, employeeId);
        onDone();
    };

    const runAndClose = (action: (key: string) => void) => () => {
        action(card.key);
        onDone();
    };

    return (
        <>
            {onUndoReplace && card.replaced && (
                <DockAction label="Deshacer reemplazo" icon={<Undo2Icon className="size-5" aria-hidden="true" />} onClick={runAndClose(onUndoReplace)} />
            )}

            {onReplace && (
                <DockAction label="Reemplazar" icon={<ArrowLeftRightIcon className="size-5" aria-hidden="true" />} onClick={() => setReplacing(true)} />
            )}

            {onRemove && (
                <DockAction label="Quitar" tone="text-red-700" icon={<UserMinusIcon className="size-5" aria-hidden="true" />} onClick={runAndClose(onRemove)} />
            )}

            {onReplace && (
                <TouchSheet open={replacing} onClose={() => setReplacing(false)} title={`¿Quién entra en lugar de ${card.name}?`}>
                    <EmployeePicker
                        groups={[{ id: 'replacements', label: 'Reemplazos', options: getReplacementOptions?.(card.key) ?? [] }]}
                        isLoading={isLoadingOptions}
                        onSubmit={handleReplace}
                    />
                </TouchSheet>
            )}
        </>
    )
}
