import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { NET_OVER_APPLIED_MESSAGE } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import { APPLIED_OVER_INTAKE_MESSAGE } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export const GRN_FORM_KEYS = ['entry_date', 'grn', 'intake_lbs', 'applied_raw_lbs', 'observations'];

const grnRuleErrorFields = (): [string, string][] => [
    ['El GRN ya está registrado', 'grn'],
    [APPLIED_OVER_INTAKE_MESSAGE, 'applied_raw_lbs'],
    [NET_OVER_APPLIED_MESSAGE, 'applied_raw_lbs'],
];

export const getGrnRuleErrorField = (message: string): string | null =>
    grnRuleErrorFields().find(([prefix]) => message.startsWith(prefix))?.[1] ?? null;

export const isGrnTaskNotInProgressError = (message: string) => message.startsWith('Solo se pueden registrar GRN');

export const isGrnRecordNotFoundError = (message: string) => message.startsWith('El registro GRN no existe');

export const shouldRefreshGrnRecords = (message: string) => isGrnTaskNotInProgressError(message) || isGrnRecordNotFoundError(message);

export function splitGrnRecordErrors(errors: Record<string, string[]>): PerformanceRecordFormErrors {
    const byField: Record<string, string> = {};
    const general: string[] = [];

    for (const [key, messages] of Object.entries(errors)) {
        if (GRN_FORM_KEYS.includes(key)) byField[key] = messages[0];
        else general.push(...messages);
    }

    return { byField, general };
}
