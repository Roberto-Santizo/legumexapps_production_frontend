import { toNullableText, type WeeklyPlanTaskTimeout, type WeeklyPlanTaskTimeoutUpdateForm, type WeeklyPlanTaskTimeoutUpdatePayload } from "@/features/weekly-plan-task-timeouts/weekly-plan-task-timeouts";

const dateTimeInputFormatter = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Guatemala',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
});

const toDateTimeInput = (date: Date) => dateTimeInputFormatter.format(date).replace(' ', 'T');

export const toTimeoutUpdateForm = (timeout: WeeklyPlanTaskTimeout): WeeklyPlanTaskTimeoutUpdateForm => ({
    timeout_id: timeout.timeout_id,
    observation: timeout.observation ?? '',
    start_date: toDateTimeInput(new Date(timeout.start_date)),
    end_date: timeout.end_date ? toDateTimeInput(new Date(timeout.end_date)) : ''
});

export function toTimeoutDatesPayload(timeout: WeeklyPlanTaskTimeout, form: WeeklyPlanTaskTimeoutUpdateForm): WeeklyPlanTaskTimeoutUpdatePayload {
    const initial = toTimeoutUpdateForm(timeout);

    return {
        ...(form.start_date !== initial.start_date && { start_date: `${form.start_date}:00` }),
        ...(form.end_date && form.end_date !== initial.end_date && { end_date: `${form.end_date}:00` })
    };
}

export function toTimeoutUpdatePayload(timeout: WeeklyPlanTaskTimeout, form: WeeklyPlanTaskTimeoutUpdateForm): WeeklyPlanTaskTimeoutUpdatePayload {
    const observation = toNullableText(form.observation);

    return {
        ...(form.timeout_id !== timeout.timeout_id && { timeout_id: form.timeout_id }),
        ...(observation !== toNullableText(timeout.observation) && { observation }),
        ...toTimeoutDatesPayload(timeout, form)
    };
}

export const validateTimeoutNotFuture = (value: string | null) =>
    !value || value <= toDateTimeInput(new Date()) || 'La fecha no puede ser futura';

export const validateTimeoutEndAfterStart = (endDate: string | null, form: WeeklyPlanTaskTimeoutUpdateForm) =>
    !endDate || endDate >= form.start_date || 'La fecha de fin no puede ser anterior a la fecha de inicio';
