import { formatNumber } from "@/features/shared/shared";
import { formatPercent } from "@/features/weekly-plan-task-lot-records/weekly-plan-task-lot-records";
import { usedLbsOfGrn, type GrnRecordStat, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export const grnRecordLabel = (grnRecord: WeeklyPlanTaskGrnRecord): string => `GRN ${grnRecord.grn ?? 'sin número'}`;

export const formatGrnLbs = (value: number | null): string => value === null ? '—' : `${formatNumber(value)} lbs`;

export const formatGrnPercent = (value: number | null): string => value === null ? '—' : formatPercent(value);

export const grnDeleteWarning = (grnRecord: WeeklyPlanTaskGrnRecord): string => {
    const count = grnRecord.products.length;

    if (count === 0) return 'El GRN se eliminará de forma definitiva.';

    return `También se eliminará${count === 1 ? ' su producto registrado' : `n sus ${count} productos registrados`}. Esta acción no se puede deshacer.`;
};

export const grnCloseWarning = (): string =>
    'El GRN y sus productos quedarán bloqueados. Solo un usuario con permiso de corrección podrá modificarlos.';

export const grnClosedCaption = (grnRecord: WeeklyPlanTaskGrnRecord): string =>
    ['Cerrado', grnRecord.closed_by_name && `por ${grnRecord.closed_by_name}`, grnRecord.closed_at && `· ${grnRecord.closed_at}`]
        .filter(Boolean)
        .join(' ');

export const grnLockedReason = (grnRecord: WeeklyPlanTaskGrnRecord): string =>
    grnRecord.is_closed
        ? 'GRN cerrado: no tiene permiso para modificarlo'
        : 'No tiene permiso para registrar productos en este GRN';

export const grnWeightCaption = (grnRecord: WeeklyPlanTaskGrnRecord): string =>
    grnRecord.is_closed
        ? `MP aplicada ${formatGrnLbs(grnRecord.applied_raw_lbs)}`
        : `Ingreso ${formatGrnLbs(grnRecord.intake_lbs)}`;

export const grnRecordStats = (grnRecord: WeeklyPlanTaskGrnRecord): GrnRecordStat[] =>
    grnRecord.is_closed
        ? [
            { label: 'MP aplicada', value: formatGrnLbs(grnRecord.applied_raw_lbs) },
            { label: 'Saldo', value: formatGrnLbs(grnRecord.grn_balance) },
            { label: 'Rechazo', value: formatGrnLbs(grnRecord.rejected_lbs) },
        ]
        : [
            { label: 'Peso ingreso', value: formatGrnLbs(grnRecord.intake_lbs) },
            { label: 'Peso neto', value: formatGrnLbs(usedLbsOfGrn(grnRecord)) },
            { label: 'Productos', value: String(grnRecord.products.length) },
        ];
