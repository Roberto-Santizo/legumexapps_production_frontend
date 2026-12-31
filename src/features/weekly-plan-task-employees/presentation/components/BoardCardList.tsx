import { EmployeeTile, type ActivityBoardControls, type BoardCard } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    cards: BoardCard[];
    board: ActivityBoardControls;
    readonly: boolean;
    pendingKeys?: string[];
}

const NO_KEYS: string[] = [];

export function BoardCardList({ cards, board, readonly, pendingKeys = NO_KEYS }: Props) {
    if (cards.length === 0) return null;

    return (
        <ul className="grid gap-2 @lg:grid-cols-2 @4xl:grid-cols-3">
            {cards.map(({ key, name, code, position, hasTransaction, tag }) => (
                <li key={key}>
                    <EmployeeTile
                        name={name}
                        code={code}
                        position={position}
                        hasTransaction={hasTransaction}
                        tag={tag}
                        selected={board.isSelected(key)}
                        pending={pendingKeys.includes(key)}
                        onPress={readonly ? undefined : () => board.toggleSelect(key)}
                        onDragStart={readonly ? undefined : (event) => board.startDrag(event, key)}
                        onDragEnd={board.endDrag}
                    />
                </li>
            ))}
        </ul>
    )
}
