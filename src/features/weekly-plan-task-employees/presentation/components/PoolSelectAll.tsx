import { CheckCheckIcon } from "lucide-react";
import type { ActivityBoardControls, BoardCard } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    cards: BoardCard[];
    board: ActivityBoardControls;
}

export function PoolSelectAll({ cards, board }: Props) {
    if (cards.length < 2) return null;

    const keys = cards.map((card) => card.key);
    const allSelected = keys.every(board.isSelected);

    return (
        <button
            type="button"
            onClick={() => (allSelected ? board.unselectMany(keys) : board.selectMany(keys))}
            className="inline-flex min-h-11 shrink-0 cursor-pointer touch-manipulation items-center gap-2 rounded-xl px-3 text-sm font-semibold text-brand-ink transition-colors active:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand motion-reduce:transition-none"
        >
            <CheckCheckIcon className="size-5" aria-hidden="true" />
            {allSelected ? 'Quitar selección' : `Seleccionar ${cards.length}`}
        </button>
    )
}
