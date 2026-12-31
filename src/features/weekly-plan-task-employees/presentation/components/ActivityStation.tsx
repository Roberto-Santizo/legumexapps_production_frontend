import { BoardCardList, formatSlotPeople, StationAddEmployee, type ActivityBoardControls, type ActivitySlot, type BoardCard, type StationAddConfig } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    slot: ActivitySlot;
    cards: BoardCard[];
    poolCards: BoardCard[];
    poolTitle: string;
    board: ActivityBoardControls;
    readonly: boolean;
    pendingKeys?: string[];
    addEmployee?: StationAddConfig;
}

export function ActivityStation({ slot, cards, poolCards, poolTitle, board, readonly, pendingKeys, addEmployee }: Props) {
    return (
        <li className="overflow-hidden rounded-xl border border-line bg-surface">
            <header className="flex min-h-18 items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold leading-snug text-ink">{slot.activity}</h3>
                    <p className="mt-0.5 text-sm tabular-nums text-ink-muted">
                        {formatSlotPeople(slot.used)} · <span className="font-mono text-xs">{slot.unit}</span>
                    </p>
                </div>

                {!readonly && <StationAddEmployee slot={slot} poolCards={poolCards} poolTitle={poolTitle} board={board} addEmployee={addEmployee} />}
            </header>

            {cards.length > 0 && (
                <div className="border-t border-line bg-canvas/50 p-2">
                    <BoardCardList cards={cards} board={board} readonly={readonly} pendingKeys={pendingKeys} />
                </div>
            )}
        </li>
    )
}
