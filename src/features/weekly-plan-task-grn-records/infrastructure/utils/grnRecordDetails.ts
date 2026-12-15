import { clampPercent, formatGrnLbs, formatGrnPercent, grnClosedCaption, usedLbsOfGrn, type GrnRecordStat, type GrnYieldSegment, type GrnYieldSegmentKey, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

const GRN_YIELD_TONES: Record<GrnYieldSegmentKey, string> = {
    net: 'bg-brand',
    rejected: 'bg-[#a3402f]/70'
};

export const grnYieldSegmentTone = (key: GrnYieldSegmentKey): string => GRN_YIELD_TONES[key];

export const grnRecordDetailStats = (grnRecord: WeeklyPlanTaskGrnRecord): GrnRecordStat[] => [
    { label: 'Peso ingreso', value: formatGrnLbs(grnRecord.intake_lbs) },
    { label: 'MP aplicada', value: formatGrnLbs(grnRecord.applied_raw_lbs) },
    { label: 'Saldo', value: formatGrnLbs(grnRecord.grn_balance) },
    { label: 'Productos', value: String(grnRecord.products.length) },
];

export function grnYieldSegments(grnRecord: WeeklyPlanTaskGrnRecord): GrnYieldSegment[] | null {
    if (grnRecord.applied_raw_lbs === null || grnRecord.recovery_pct === null) return null;

    const netPercent = clampPercent(grnRecord.recovery_pct);

    return [
        {
            key: 'net',
            label: 'Peso neto',
            percent: netPercent,
            value: `${formatGrnLbs(usedLbsOfGrn(grnRecord))} · ${formatGrnPercent(grnRecord.recovery_pct)}`
        },
        {
            key: 'rejected',
            label: 'Rechazo',
            percent: Math.min(clampPercent(grnRecord.rejection_pct ?? 0), 100 - netPercent),
            value: `${formatGrnLbs(grnRecord.rejected_lbs)} · ${formatGrnPercent(grnRecord.rejection_pct)}`
        },
    ];
}

export const grnYieldPendingCaption = (grnRecord: WeeklyPlanTaskGrnRecord): string =>
    grnRecord.is_closed
        ? 'El GRN no tiene MP aplicada registrada.'
        : 'La MP aplicada y el rechazo se registran al cerrar el GRN.';

export const grnRecordAuthorCaption = (grnRecord: WeeklyPlanTaskGrnRecord): string =>
    [`Registrado por ${grnRecord.user_name}`, grnRecord.is_closed && grnClosedCaption(grnRecord)]
        .filter(Boolean)
        .join(' · ');

export const grnRecordsCaption = (grnRecords: WeeklyPlanTaskGrnRecord[]): string => {
    const open = grnRecords.filter(grnRecord => !grnRecord.is_closed).length;
    const status = open === 0 ? 'todos cerrados' : `${open} ${open === 1 ? 'abierto' : 'abiertos'}`;

    return `${grnRecords.length} GRN · ${status}`;
};
