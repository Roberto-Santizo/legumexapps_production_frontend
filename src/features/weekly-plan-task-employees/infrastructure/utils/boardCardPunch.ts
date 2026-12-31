export const WITH_PUNCH_LABEL = 'Con marcaje hoy';
export const MISSING_PUNCH_LABEL = 'Sin marcaje hoy';

export const getPunchLabel = (hasTransaction: boolean): string =>
    hasTransaction ? WITH_PUNCH_LABEL : MISSING_PUNCH_LABEL;

export const getEmployeeTileLabel = (name: string, code: string, hasTransaction?: boolean): string => {
    const punch = hasTransaction === undefined ? [] : [getPunchLabel(hasTransaction)];

    return [name, code, ...punch].join('. ');
};
