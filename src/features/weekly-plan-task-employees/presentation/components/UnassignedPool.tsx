import type { ReactNode } from "react";
import { BoardCardList, PoolEmptyState, PoolSelectAll, type ActivityBoardControls, type BoardCard } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    cards: BoardCard[];
    query: string;
    matchesElsewhere: number;
    board: ActivityBoardControls;
    description: string;
    readonly: boolean;
    pendingKeys?: string[];
    onShowActivities: () => void;
    footer?: ReactNode;
}

export function UnassignedPool({ cards, query, matchesElsewhere, board, description, readonly, pendingKeys, onShowActivities, footer }: Props) {
    return (
        <div className="space-y-3">
            <div className="flex min-h-11 items-center justify-between gap-4">
                <p className="text-sm text-ink-muted">{description}</p>
                {!readonly && <PoolSelectAll cards={cards} board={board} />}
            </div>

            <BoardCardList cards={cards} board={board} readonly={readonly} pendingKeys={pendingKeys} />

            {cards.length === 0 && <PoolEmptyState query={query} matchesElsewhere={matchesElsewhere} onShowActivities={onShowActivities} />}

            {footer}
        </div>
    )
}
