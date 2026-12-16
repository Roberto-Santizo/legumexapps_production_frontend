import { WeeklyPlanTaskGrnRecordSchema } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import type { z } from "zod";

export type WeeklyPlanTaskGrnRecord = z.infer<typeof WeeklyPlanTaskGrnRecordSchema>;

export type GrnClosingForm = {
    applied_raw_lbs: string;
    rejected_lbs: string;
}

export type GrnRecordForm = GrnClosingForm & {
    entry_date: string;
    grn: string;
    intake_lbs: string;
    observations: string;
}

export type GrnRecordPayload = {
    entry_date: string;
    grn: string;
    intake_lbs: number;
    observations: string | null;
}

export type GrnClosingPayload = {
    applied_raw_lbs: number;
    rejected_lbs: number;
}

export type GrnRecordCreatePayload = GrnRecordPayload & {
    weekly_plan_task_id: number;
}

export type GrnRecordUpdatePayload = Partial<GrnRecordPayload & GrnClosingPayload>;

export type GrnRecordUpdateVariables = {
    id: string;
    payload: GrnRecordUpdatePayload;
}

export type GrnRecordCloseVariables = {
    id: string;
    payload: GrnClosingPayload;
}

export type GrnRecordPermissions = {
    canExecute: boolean;
    canCorrectClosed: boolean;
}

export type GrnRecordAccess = {
    canWrite: boolean;
    canClose: boolean;
}

export type GrnRecordPickerActions = {
    onSelect: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onCreate: () => void;
    onEdit: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onClose: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onDelete: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
}

export type GrnRecordStat = {
    label: string;
    value: string;
}

export type GrnAppliedRange = {
    usedPercent: number;
    appliedPercent: number | null;
    outOfRange: boolean;
}

export type GrnClosingEstimate = {
    balance: number | null;
    recoveryPct: number | null;
    rejectionPct: number | null;
    range: GrnAppliedRange | null;
}

export type GrnYieldSegmentKey = 'net' | 'rejected';

export type GrnYieldSegment = {
    key: GrnYieldSegmentKey;
    label: string;
    percent: number;
    value: string;
}
