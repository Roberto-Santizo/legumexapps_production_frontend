import { getCurrentDate } from "@/features/shared/shared";
import type { GrnRecordForm, GrnRecordPayload } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export const GRN_MAX_LENGTH = 50;

export const GRN_OBSERVATIONS_MAX_LENGTH = 500;

export const APPLIED_OVER_INTAKE_MESSAGE = 'La MP aplicada no puede superar el peso de ingreso';

export const defaultGrnRecordForm = (): GrnRecordForm => ({
    entry_date: getCurrentDate(),
    grn: '',
    intake_lbs: '',
    applied_raw_lbs: '',
    observations: ''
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
    applied_raw_lbs: Number(form.applied_raw_lbs),
    observations: form.observations.trim() === '' ? null : form.observations.trim()
});

export const validateAppliedRawLbs = (applied: string, form: GrnRecordForm): true | string => {
    const intakeLbs = toNumberOrNull(form.intake_lbs);
    const appliedLbs = toNumberOrNull(applied);

    return intakeLbs !== null && appliedLbs !== null && appliedLbs > intakeLbs ? APPLIED_OVER_INTAKE_MESSAGE : true;
};
