import { formatRecordValue, isNumericRecordColumn, type PerformanceRecordColumn } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { RecipientWeightValue } from "@/features/recipients/recipients";
import { getProductRecordValue, NET_WEIGHT_FIELD_KEY, RAW_MATERIAL_FIELD_KEY, RECIPIENT_FIELD_KEY, type WeeklyPlanTaskProductRecord } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    column: PerformanceRecordColumn;
    record: WeeklyPlanTaskProductRecord;
}

export function ProductRecordCell({ column, record }: Props) {
    if (column.key === RAW_MATERIAL_FIELD_KEY) return (
        <td data-label={column.label} className="px-5 py-3.5">
            <span className="block max-w-56 truncate text-sm font-semibold text-ink" title={record.raw_material_name}>{record.raw_material_name}</span>
            <span className="block font-mono text-xs text-ink-subtle">{record.raw_material_code}</span>
        </td>
    );

    if (column.key === RECIPIENT_FIELD_KEY) return (
        <td data-label={column.label} className="px-5 py-3.5">
            {record.recipient_name === null ? (
                <span className="text-sm text-ink-subtle">—</span>
            ) : (
                <>
                    <span className="block max-w-48 truncate text-sm text-ink-muted" title={record.recipient_name}>{record.recipient_name}</span>
                    {record.recipient_weight !== null && (
                        <RecipientWeightValue weight={record.recipient_weight} className="text-xs text-ink-subtle" />
                    )}
                </>
            )}
        </td>
    );

    const value = getProductRecordValue(record, column.key);
    const tone = value === null ? 'text-ink-subtle' : column.key === NET_WEIGHT_FIELD_KEY ? 'font-semibold text-ink' : 'text-ink-muted';

    if (isNumericRecordColumn(column)) return (
        <td data-label={column.label} className={`whitespace-nowrap px-5 py-3.5 text-right font-mono text-sm tabular-nums ${tone}`}>
            {formatRecordValue(column, value)}
        </td>
    );

    return (
        <td data-label={column.label} className={`px-5 py-3.5 text-sm ${tone}`}>
            <span className="block max-w-56 truncate" title={typeof value === 'string' ? value : undefined}>
                {formatRecordValue(column, value)}
            </span>
        </td>
    );
}
