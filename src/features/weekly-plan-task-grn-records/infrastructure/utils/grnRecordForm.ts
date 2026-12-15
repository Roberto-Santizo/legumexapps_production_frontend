import { getCurrentDate } from "@/features/shared/shared";
import { exceedsWeight, NET_OVER_APPLIED_MESSAGE } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import type { GrnClosingForm, GrnClosingPayload, GrnRecordForm, GrnRecordPayload, GrnRecordUpdatePayload, WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export const GRN_MAX_LENGTH = 50;

export const GRN_OBSERVATIONS_MAX_LENGTH = 500;

export const APPLIED_OVER_INTAKE_MESSAGE = 'La MP aplicada no puede superar el peso de ingreso';

export const REJECTED_OVER_APPLIED_MESSAGE = 'El rechazo no puede superar la MP aplicada';

export const APPLIED_REQUIRED_MESSAGE = 'La MP aplicada es obligatoria';

export const REJECTED_REQUIRED_MESSAGE = 'El rechazo es obligatorio';

export const GRN_MIN_POUNDS_RULE = { value: 0, message: 'Debe ser mayor o igual a 0' };

export const defaultGrnRecordForm = (): GrnRecordForm => ({
    entry_date: getCurrentDate(),
    grn: '',
    intake_lbs: '',
    applied_raw_lbs: '',
    rejected_lbs: '',
    observations: ''
});

const toFormNumber = (value: number | null): string => value === null ? '' : String(value);

export const toGrnRecordForm = (grnRecord: WeeklyPlanTaskGrnRecord): GrnRecordForm => ({
    entry_date: grnRecord.entry_date ?? '',
    grn: grnRecord.grn ?? '',
    intake_lbs: toFormNumber(grnRecord.intake_lbs),
    applied_raw_lbs: toFormNumber(grnRecord.applied_raw_lbs),
    rejected_lbs: toFormNumber(grnRecord.rejected_lbs),
    observations: grnRecord.observations ?? ''
});

export const toNumberOrNull = (value: string): number | null =>
    value.trim() === '' || Number.isNaN(Number(value)) ? null : Number(value);

export const toGrnRecordPayload = (form: GrnRecordForm): GrnRecordPayload => ({
    entry_date: form.entry_date,
    grn: form.grn.trim(),
    intake_lbs: Number(form.intake_lbs),
    observations: form.observations.trim() === '' ? null : form.observations.trim()
});

export const toGrnClosingPayload = (form: GrnClosingForm): GrnClosingPayload => ({
    applied_raw_lbs: Number(form.applied_raw_lbs),
    rejected_lbs: Number(form.rejected_lbs)
});

export const toGrnRecordEditPayload = (form: GrnRecordForm, closed: boolean): GrnRecordUpdatePayload =>
    closed ? { ...toGrnRecordPayload(form), ...toGrnClosingPayload(form) } : toGrnRecordPayload(form);

export const changedGrnRecordValues = (grnRecord: WeeklyPlanTaskGrnRecord, payload: GrnRecordUpdatePayload): GrnRecordUpdatePayload =>
    Object.fromEntries(
        (Object.keys(payload) as (keyof GrnRecordUpdatePayload)[])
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

export const validateRejectedLbs = (rejected: string, form: GrnRecordForm): true | string => {
    const rejectedLbs = toNumberOrNull(rejected);
    const appliedLbs = toNumberOrNull(form.applied_raw_lbs);

    if (rejectedLbs === null || appliedLbs === null) return true;

    return rejectedLbs > appliedLbs ? REJECTED_OVER_APPLIED_MESSAGE : true;
};
