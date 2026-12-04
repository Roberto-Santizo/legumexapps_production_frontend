import { formatNumber, type BarChartDatum } from "@/features/shared/shared";

export type DraftPlanSummaryItem = {
    label: string;
    value: string;
};

export const getTotalPlannedHours = (hoursPerLine: BarChartDatum[]): number =>
    hoursPerLine.reduce((total, item) => total + Number(item.value), 0);

export const buildDraftPlanSummary = (hoursPerLine: BarChartDatum[]): DraftPlanSummaryItem[] => [
    { label: 'Horas planificadas', value: formatNumber(getTotalPlannedHours(hoursPerLine)) },
    { label: 'Líneas con carga', value: formatNumber(hoursPerLine.filter(item => Number(item.value) > 0).length) },
];
