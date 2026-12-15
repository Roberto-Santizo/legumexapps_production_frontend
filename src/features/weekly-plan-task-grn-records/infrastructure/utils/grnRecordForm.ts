import { getCurrentDate } from "@/features/shared/shared";
import { exceedsWeight, NET_OVER_APPLIED_MESSAGE } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import type { GrnRecordForm, GrnRecordPayload, GrnRecordUpdatePayload, WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export const GRN_MAX_LENGTH = 50;

export const GRN_OBSERVATIONS_MAX_LENGTH = 500;

export const APPLIED_OVER_INTAKE_MESSAGE = 'La MP aplicada no puede superar el peso de ingreso';

const GRN_PAYLOAD_KEYS = ['entry_date', 'grn', 'intake_lbs', 'applied_raw_lbs', 'observations'] as const;

export const defaultGrnRecordForm = (): GrnRecordForm => ({
    entry_date: getCurrentDate(),
    grn: '',
    intake_lbs: '',
    applied_raw_lbs: '',
    observations: ''
});

const toFormNumber = (value: number | null): string => value === null ? '' : String(value);

export const toGrnRecordForm = (grnRecord: WeeklyPlanTaskGrnRecord): GrnRecordForm => ({
    entry_date: grnRecord.entry_date ?? '',
    grn: grnRecord.grn ?? '',
    intake_lbs: toFormNumber(grnRecord.intake_lbs),
    applied_raw_lbs: toFormNumber(grnRecord.applied_raw_lbs),
    observations: grnRecord.observations ?? ''
});

export const toNumberOrNull = (value: string): number | null =>
    value.trim() === '' || Number.isNaN(Number(value)) ? null : Number(value);

export const grnBalance = (intake: string, applied: string): number | null => {
    const intakeLbs = toNumberOrNull(intake);
    const appliedLbs = toNumberOrNull(applied);

    return intakeLbs !== null && appliedLbs !== null ? intakeLbs - appliedLbs : null;
};

export const toGrnRecordPayload = (form: GrnRecordForm): GrnRecordPayload => ({
    entry_date: form.entry_date,
    grn: form.grn.trim(),
    intake_lbs: Number(form.intake_lbs),
    applied_raw_lbs: toNumberOrNull(form.applied_raw_lbs),
    observations: form.observations.trim() === '' ? null : form.observations.trim()
});

export const changedGrnRecordValues = (grnRecord: WeeklyPlanTaskGrnRecord, payload: GrnRecordPayload): GrnRecordUpdatePayload =>
    Object.fromEntries(
        GRN_PAYLOAD_KEYS
            .filter(key => payload[key] !== grnRecord[key])
            .map(key => [key, payload[key]])
    ) as GrnRecordUpdatePayload;

export const validateAppliedRawLbs = (applied: string, form: GrnRecordForm, usedLbs = 0): true | string => {
    const intakeLbs = toNumberOrNull(form.intake_lbs);
    const appliedLbs = toNumberOrNull(applied);

    if (appliedLbs === null) return true;
    if (intakeLbs !== null && appliedLbs > intakeLbs) return APPLIED_OVER_INTAKE_MESSAGE;
    if (exceedsWeight(usedLbs, appliedLbs)) return NET_OVER_APPLIED_MESSAGE;

    return true;
};
