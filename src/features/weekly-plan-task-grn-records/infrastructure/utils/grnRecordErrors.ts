import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { NET_OVER_APPLIED_MESSAGE } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import { APPLIED_OVER_INTAKE_MESSAGE, REJECTED_OVER_APPLIED_MESSAGE } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export const GRN_FORM_KEYS = ['entry_date', 'grn', 'intake_lbs', 'applied_raw_lbs', 'rejected_lbs', 'observations'];

const GRN_STALE_STATE_PREFIXES = [
    'Solo se pueden registrar GRN',
    'El registro GRN no existe',
    'El registro GRN ya está cerrado',
    'El registro GRN está cerrado',
    'La MP aplicada y el rechazo se capturan al cerrar',
];

const grnRuleErrorFields = (): [string, string][] => [
    ['El GRN ya está registrado', 'grn'],
    [APPLIED_OVER_INTAKE_MESSAGE, 'applied_raw_lbs'],
    [NET_OVER_APPLIED_MESSAGE, 'applied_raw_lbs'],
    [REJECTED_OVER_APPLIED_MESSAGE, 'rejected_lbs'],
];

export const getGrnRuleErrorField = (message: string): string | null =>
    grnRuleErrorFields().find(([prefix]) => message.startsWith(prefix))?.[1] ?? null;

export const shouldRefreshGrnRecords = (message: string) =>
    GRN_STALE_STATE_PREFIXES.some(prefix => message.startsWith(prefix));

export function splitGrnRecordErrors(errors: Record<string, string[]>): PerformanceRecordFormErrors {
    const byField: Record<string, string> = {};
    const general: string[] = [];

    for (const [key, messages] of Object.entries(errors)) {
        if (GRN_FORM_KEYS.includes(key)) byField[key] = messages[0];
        else general.push(...messages);
    }

    return { byField, general };
}
