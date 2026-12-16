import { formatNumber } from "@/features/shared/shared";
import { exceedsWeight } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import { toNumberOrNull, type GrnAppliedRange, type GrnClosingEstimate, type GrnRecordAccess, type GrnRecordForm, type GrnRecordPermissions, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type ClosingValues = Pick<GrnRecordForm, 'intake_lbs' | 'applied_raw_lbs' | 'rejected_lbs'>;

export const clampPercent = (value: number): number => Math.min(Math.max(value, 0), 100);

const percentOf = (value: number | null, total: number | null): number | null =>
    value === null || total === null || total <= 0 ? null : (value / total) * 100;

export const getGrnRecordAccess = (grnRecord: WeeklyPlanTaskGrnRecord, { canExecute, canCorrectClosed }: GrnRecordPermissions): GrnRecordAccess => ({
    canWrite: grnRecord.is_closed ? canCorrectClosed : canExecute,
    canClose: !grnRecord.is_closed && canExecute
});

function toAppliedRange(intakeLbs: number | null, appliedLbs: number | null, usedLbs: number): GrnAppliedRange | null {
    if (intakeLbs === null || intakeLbs <= 0) return null;

    return {
        usedPercent: clampPercent((usedLbs / intakeLbs) * 100),
        appliedPercent: appliedLbs === null ? null : clampPercent((appliedLbs / intakeLbs) * 100),
        outOfRange: appliedLbs !== null && (appliedLbs > intakeLbs || exceedsWeight(usedLbs, appliedLbs))
    };
}

export function estimateGrnClosing(values: ClosingValues, usedLbs: number): GrnClosingEstimate {
    const intakeLbs = toNumberOrNull(values.intake_lbs);
    const appliedLbs = toNumberOrNull(values.applied_raw_lbs);

    return {
        balance: intakeLbs !== null && appliedLbs !== null ? intakeLbs - appliedLbs : null,
        recoveryPct: percentOf(appliedLbs === null ? null : usedLbs, appliedLbs),
        rejectionPct: percentOf(toNumberOrNull(values.rejected_lbs), appliedLbs),
        range: toAppliedRange(intakeLbs, appliedLbs, usedLbs)
    };
}

export const appliedRawLbsHint = (intake: string, usedLbs: number): string => {
    const intakeLbs = toNumberOrNull(intake);

    return intakeLbs === null
        ? `Mínimo ${formatNumber(usedLbs)} lbs: el peso neto registrado.`
        : `Entre ${formatNumber(usedLbs)} lbs (peso neto registrado) y ${formatNumber(intakeLbs)} lbs (ingreso).`;
};
