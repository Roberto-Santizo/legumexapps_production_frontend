import { formatPosition, normalizeSearch, type BoardCard, type EmployeeOption, type EmployeePickerGroup } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

export const toCardOption = (card: BoardCard): EmployeeOption => {
    const position = formatPosition(card.position);

    return {
        value: card.key,
        label: `${card.code} ${card.name} ${position}`,
        name: card.name,
        code: card.code,
        position,
        hasTransaction: card.hasTransaction,
    };
};

export const filterEmployeeOptions = (options: EmployeeOption[], query: string): EmployeeOption[] => {
    const needle = normalizeSearch(query);

    return needle === '' ? options : options.filter((option) => normalizeSearch(option.label).includes(needle));
};

export const buildStationPickerGroups = (poolCards: BoardCard[], poolLabel: string, additionOptions?: EmployeeOption[]): EmployeePickerGroup[] => [
    ...(poolCards.length > 0 ? [{ id: 'pool', label: poolLabel, options: poolCards.map(toCardOption) }] : []),
    ...(additionOptions ? [{ id: 'additions', label: 'Altas', options: additionOptions }] : []),
];

export const splitPickedValues = (values: string[], poolCards: BoardCard[]): { cardKeys: string[]; employeeIds: string[] } => {
    const poolKeys = new Set(poolCards.map((card) => card.key));

    return {
        cardKeys: values.filter((value) => poolKeys.has(value)),
        employeeIds: values.filter((value) => !poolKeys.has(value)),
    };
};

export const toggleValue = (values: string[], value: string): string[] =>
    values.includes(value) ? values.filter((item) => item !== value) : [...values, value];

export const formatAddToActivity = (count: number, activity: string): string =>
    count === 0 ? `Elige a quién agregar a ${activity}` : `Agregar ${count} a ${activity}`;
