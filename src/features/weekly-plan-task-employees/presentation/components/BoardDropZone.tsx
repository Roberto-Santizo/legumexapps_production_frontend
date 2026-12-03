import type { ReactNode } from "react";
import { areAllAt, getZoneTone, type ActivityBoardControls, type BoardTarget, type ZoneTone } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    target: BoardTarget;
    canDrop: boolean;
    board: ActivityBoardControls;
    alert?: boolean;
    className?: string;
    children: ReactNode;
}

const TONE_CLASS: Record<ZoneTone, string> = {
    idle: 'border-line',
    eligible: 'border-dashed border-brand/50',
    over: 'border-brand bg-brand-soft/50 ring-4 ring-brand/10',
    blocked: 'border-line opacity-45',
};

export function BoardDropZone({ target, canDrop, board, alert = false, className = '', children }: Props) {
    const { movingCards } = board;
    const tone = getZoneTone(movingCards.length > 0, canDrop, board.overTarget === target, areAllAt(movingCards, target));

    return (
        <div
            onDragOver={canDrop ? (event) => board.hover(event, target) : undefined}
            onDragLeave={canDrop ? board.leave : undefined}
            onDrop={canDrop ? (event) => board.drop(event, target) : undefined}
            className={`flex flex-col overflow-hidden rounded-xl border transition-[border-color,background-color,opacity,box-shadow] motion-reduce:transition-none ${alert && tone === 'idle' ? 'border-red-300' : TONE_CLASS[tone]} ${className}`}
        >
            {children}
        </div>
    )
}
