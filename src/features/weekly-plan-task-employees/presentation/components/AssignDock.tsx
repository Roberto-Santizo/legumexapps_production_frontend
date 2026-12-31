import { motion } from "framer-motion";
import { XIcon } from "lucide-react";
import { AssignDockActions, AssignTargetButton, DOCK_TRANSITION, formatSelection, type ActivityBoardControls, type ActivitySlot, type BoardCardActions } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    slots: ActivitySlot[];
    board: ActivityBoardControls;
    allowUnassign: boolean;
    actions: BoardCardActions;
}

export function AssignDock({ slots, board, allowUnassign, actions }: Props) {
    const { movingCards, isDragging } = board;
    const [first] = movingCards;
    const single = movingCards.length === 1;

    return (
        <motion.section
            aria-label="Elegir actividad"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={DOCK_TRANSITION}
            className="rounded-t-2xl border border-b-0 border-line-strong bg-surface px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_32px_-12px_rgba(35,60,56,0.35)]"
        >
            <header className="flex flex-wrap items-center gap-2">
                <p aria-live="polite" className="min-w-40 flex-1 text-sm text-ink-muted">
                    ¿Dónde trabajará{single ? '' : 'n'}?
                    <span className="block truncate text-base font-semibold text-ink">{formatSelection(movingCards)}</span>
                </p>

                {single && !isDragging && <AssignDockActions key={first.key} card={first} actions={actions} onDone={board.clear} />}

                <button
                    type="button"
                    onClick={board.clear}
                    aria-label="Cancelar selección"
                    className="flex size-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-xl text-ink-muted active:bg-canvas focus-visible:outline-2 focus-visible:outline-brand"
                >
                    <XIcon className="size-6" />
                </button>
            </header>

            <ul className="mt-3 grid max-h-[40dvh] grid-cols-2 gap-2 overflow-y-auto overscroll-contain min-[720px]:grid-cols-3 lg:grid-cols-4">
                {slots.map((slot) => (
                    <li key={slot.id} className="flex">
                        <AssignTargetButton target={slot.id} label={slot.activity} count={slot.used} board={board} />
                    </li>
                ))}

                {allowUnassign && (
                    <li className="flex">
                        <AssignTargetButton target={null} label="Sin actividad" board={board} />
                    </li>
                )}
            </ul>
        </motion.section>
    )
}
