import type { BoardCard } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

export const WITH_PUNCH_LABEL = 'Con marcaje hoy';
export const MISSING_PUNCH_LABEL = 'Sin marcaje hoy';

export const getPunchLabel = (hasTransaction: boolean): string =>
    hasTransaction ? WITH_PUNCH_LABEL : MISSING_PUNCH_LABEL;

export const getBoardCardLabel = (card: BoardCard, selected: boolean): string => {
    const punch = card.hasTransaction === undefined ? [] : [getPunchLabel(card.hasTransaction)];

    return [card.name, ...punch, selected ? 'Seleccionado' : 'Arrastra o selecciona para mover'].join('. ');
};
