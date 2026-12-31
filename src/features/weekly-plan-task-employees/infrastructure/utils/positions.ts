import type { ConfirmSummary } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

export const hasTaskPositions = (positions: number): boolean => positions > 0;

export const getConfirmQuestion = (finalCount: number) => ({
    title: '¿Desea confirmar el personal de la tarea?',
    description: `La tarea quedará con ${finalCount} ${finalCount === 1 ? 'empleado' : 'empleados'} y pasará a lista para ejecución. La confirmación se hace una sola vez.`,
});

export const getDiscardQuestion = () => ({
    title: '¿Descartar los cambios del tablero?',
    description: 'Se perderán las actividades asignadas, los reemplazos, las altas y las bajas que aún no confirmas.',
});

const formatChange = (count: number, singular: string, plural: string): string[] =>
    count > 0 ? [`${count} ${count === 1 ? singular : plural}`] : [];

export const formatSummaryChanges = ({ replacements, additions, removals }: ConfirmSummary): string =>
    [
        ...formatChange(replacements, 'reemplazo', 'reemplazos'),
        ...formatChange(additions, 'alta', 'altas'),
        ...formatChange(removals, 'baja', 'bajas'),
    ].join(' · ');

export const getPlacedPercentage = ({ finalCount, pendingActivities }: ConfirmSummary): number =>
    finalCount === 0 ? 0 : ((finalCount - pendingActivities) / finalCount) * 100;
