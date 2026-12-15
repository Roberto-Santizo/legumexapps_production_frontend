import { formatNumber } from "@/features/shared/shared";
import type { WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export const grnRecordLabel = (grnRecord: WeeklyPlanTaskGrnRecord): string => `GRN ${grnRecord.grn ?? 'sin número'}`;

export const formatGrnLbs = (value: number | null): string => value === null ? '—' : `${formatNumber(value)} lbs`;

export const grnDeleteWarning = (grnRecord: WeeklyPlanTaskGrnRecord): string => {
    const count = grnRecord.products.length;

    if (count === 0) return 'El GRN se eliminará de forma definitiva.';

    return `También se eliminará${count === 1 ? ' su producto registrado' : `n sus ${count} productos registrados`}. Esta acción no se puede deshacer.`;
};
