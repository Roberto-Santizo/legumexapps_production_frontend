import { useState, type KeyboardEvent, type ReactNode } from "react";
import { FadeSwitch } from "@/features/shared/shared";
import { ActivityStationList, AssignDock, BoardToolbar, countPlaced, filterBoardCards, formatPlacedCount, getBoardView, getCardsAt, StaffListEmpty, StaffListError, StaffListLoading, UnassignedPool, useActivityBoard, type ActivitySlot, type BoardCard, type BoardCardActions, type BoardTarget, type StaffBoardTab, type StationAddConfig } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    slots: ActivitySlot[];
    cards: BoardCard[];
    isLoading: boolean;
    errorMessage?: string;
    poolTitle: string;
    poolDescription: string;
    showPool: boolean;
    allowUnassign?: boolean;
    readonly?: boolean;
    pendingKeys?: string[];
    onMove: (keys: string[], target: BoardTarget) => void;
    actions?: BoardCardActions;
    addEmployee?: StationAddConfig;
    poolFooter?: ReactNode;
    summaryBar?: ReactNode;
}

const NO_ACTIONS: BoardCardActions = {};

export function StaffActivityBoard({ slots, cards, isLoading, errorMessage, poolTitle, poolDescription, showPool, allowUnassign = false, readonly = false, pendingKeys, onMove, actions = NO_ACTIONS, addEmployee, poolFooter, summaryBar }: Props) {
    const [tab, setTab] = useState<StaffBoardTab>('pool');
    const [query, setQuery] = useState('');

    const handleMove = (keys: string[], target: BoardTarget) => {
        setQuery('');
        onMove(keys, target);
    };

    const board = useActivityBoard({ cards, onMove: handleMove });
    const view = getBoardView(isLoading, errorMessage, slots.length, showPool);
    const ready = view === 'board' || view === 'board-pool';
    const activeTab = showPool ? tab : 'activities';
    const isMoving = ready && board.movingCards.length > 0;

    const visibleCards = filterBoardCards(cards, query);
    const visiblePool = getCardsAt(visibleCards, null);

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') board.clear();
    };

    return (
        <section aria-label="Personal por actividad" onKeyDown={handleKeyDown} className={readonly ? '' : isMoving ? 'pb-[60dvh]' : 'pb-44 sm:pb-32'}>
            {ready && readonly && (
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h2 className="text-base font-semibold text-ink">Personal por actividad</h2>
                    <span className="font-mono text-sm text-ink-muted">{formatPlacedCount(cards)}</span>
                </div>
            )}

            {ready && !readonly && (
                <BoardToolbar
                    tab={activeTab}
                    onTabChange={setTab}
                    showPool={showPool}
                    poolTitle={poolTitle}
                    poolCount={getCardsAt(cards, null).length}
                    placedCount={countPlaced(cards)}
                    query={query}
                    onQueryChange={setQuery}
                />
            )}

            <FadeSwitch switchKey={view} className="@container mt-2">
                {(view === 'loading' || view === 'error') && (
                    <div className="overflow-hidden rounded-xl border border-line bg-surface">
                        {view === 'loading' && <StaffListLoading />}
                        {view === 'error' && <StaffListError message={errorMessage ?? ''} />}
                    </div>
                )}

                {view === 'empty' && (
                    <div className="rounded-xl border border-line bg-surface">
                        <StaffListEmpty
                            title="La línea no tiene actividades"
                            description="Asigna sus actividades en el detalle de la línea para poder asignar personal."
                        />
                    </div>
                )}

                {ready && (
                    <div className="space-y-3">
                        {showPool && (readonly || activeTab === 'pool') && (
                            <UnassignedPool
                                cards={visiblePool}
                                query={query}
                                matchesElsewhere={countPlaced(visibleCards)}
                                board={board}
                                description={poolDescription}
                                readonly={readonly}
                                pendingKeys={pendingKeys}
                                onShowActivities={() => setTab('activities')}
                                footer={poolFooter}
                            />
                        )}

                        {(readonly || activeTab === 'activities') && (
                            <ActivityStationList
                                slots={slots}
                                cards={visibleCards}
                                poolCards={getCardsAt(cards, null)}
                                poolTitle={poolTitle}
                                query={query}
                                board={board}
                                readonly={readonly}
                                pendingKeys={pendingKeys}
                                addEmployee={addEmployee}
                            />
                        )}
                    </div>
                )}
            </FadeSwitch>

            {!readonly && (
                <div className="fixed inset-x-0 bottom-0 z-30">
                    {isMoving
                        ? <AssignDock slots={slots} board={board} allowUnassign={allowUnassign} actions={actions} />
                        : summaryBar}
                </div>
            )}
        </section>
    )
}
