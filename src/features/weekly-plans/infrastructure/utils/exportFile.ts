export const getWeeklyPlanExportFileName = (week: number | string, year: number | string) =>
    `Planificación Semanal ${week}-${year}.xlsx`;

export const getWeeklyPlanPackingMaterialsExportFileName = (week: number | string, year: number | string) =>
    `Materiales de Empaque ${week}-${year}.xlsx`;
