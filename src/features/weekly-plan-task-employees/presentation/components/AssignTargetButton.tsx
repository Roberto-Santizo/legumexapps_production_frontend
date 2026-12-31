import { CheckIcon } from "lucide-react";
import { canPlaceAt, getTargetTone, type ActivityBoardControls, type BoardTarget, type TargetTone } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    target: BoardTarget;
    label: string;
    count?: number;
    board: ActivityBoardControls;
}

const TONE_CLASS: Record<TargetTone, string> = {
    current: 'cursor-not-allowed border-line bg-canvas text-ink-muted',
    available: 'cursor-pointer border-line-strong bg-surface text-ink active:border-brand active:bg-brand-soft',
    over: 'border-brand bg-brand text-surface',
};

export function AssignTargetButton({ target, label, count, board }: Props) {
    const available = canPlaceAt(board.movingCards, target);
    const tone = getTargetTone(available, board.overTarget === target);

    return (
        <button
            type="button"
            onClick={() => board.place(target)}
            onDragOver={available ? (event) => board.hover(event, target) : undefined}
            onDragLeave={available ? board.leave : undefined}
            onDrop={available ? (event) => board.drop(event, target) : undefined}
            disabled={!available}
            className={`flex min-h-15 w-full touch-manipulation items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-brand motion-reduce:transition-none ${target === null ? 'border-dashed' : ''} ${TONE_CLASS[tone]}`}
        >
            <span className="line-clamp-2 text-sm font-semibold leading-snug">{label}</span>

            {available
                ? count !== undefined && <span className="shrink-0 font-mono text-sm tabular-nums">{count}</span>
                : <span className="flex shrink-0 items-center gap-1 text-xs font-medium"><CheckIcon className="size-4" aria-hidden="true" />Aquí</span>}
        </button>
    )
}
