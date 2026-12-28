import type { DraftWeeklyPlan } from "@/features/draft-weekly-plans/draft-weekly-plans";

export const getDraftWeeklyPlanExportFileName = ({ week, year }: Pick<DraftWeeklyPlan, 'week' | 'year'>) =>
    `Planificación Borrador ${week}-${year}.xlsx`;
