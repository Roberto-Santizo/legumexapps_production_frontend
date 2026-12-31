import { ActivityStation, filterSlotsByCards, getCardsAt, StaffListEmpty, type ActivityBoardControls, type ActivitySlot, type BoardCard, type StationAddConfig } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    slots: ActivitySlot[];
    cards: BoardCard[];
    poolCards: BoardCard[];
    poolTitle: string;
    query: string;
    board: ActivityBoardControls;
    readonly: boolean;
    pendingKeys?: string[];
    addEmployee?: StationAddConfig;
}

export function ActivityStationList({ slots, cards, poolCards, poolTitle, query, board, readonly, pendingKeys, addEmployee }: Props) {
    const visibleSlots = filterSlotsByCards(slots, cards, query);

    if (visibleSlots.length === 0) {
        return (
            <StaffListEmpty
                title={`Nadie con actividad coincide con «${query.trim()}»`}
                description="Revisa el nombre o busca por código."
            />
        )
    }

    return (
        <ul className="space-y-3">
            {visibleSlots.map((slot) => (
                <ActivityStation
                    key={slot.id}
                    slot={slot}
                    cards={getCardsAt(cards, slot.id)}
                    poolCards={poolCards}
                    poolTitle={poolTitle}
                    board={board}
                    readonly={readonly}
                    pendingKeys={pendingKeys}
                    addEmployee={addEmployee}
                />
            ))}
        </ul>
    )
}
