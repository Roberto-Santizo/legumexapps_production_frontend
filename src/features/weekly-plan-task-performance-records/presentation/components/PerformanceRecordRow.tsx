import { ActionsMenu } from "@/features/shared/shared";
import type { CapturedRecordMeta } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { PencilIcon, Trash2Icon } from "lucide-react";
import type { ReactNode } from "react";

type Props<T extends CapturedRecordMeta> = {
    record: T;
    editable: boolean;
    onEdit: (record: T) => void;
    onDelete: (record: T) => void;
    children: ReactNode;
}

export function PerformanceRecordRow<T extends CapturedRecordMeta>({ record, editable, onEdit, onDelete, children }: Props<T>) {
    return (
        <tr className="tbody-tr">
            <td data-label="Hora" className="whitespace-nowrap px-5 py-3.5 font-mono text-sm tabular-nums text-ink">{record.recorded_at ?? '—'}</td>

            {children}

            <td data-label="Registró" className="px-5 py-3.5">
                <p className="truncate text-sm text-ink">{record.user_name}</p>
                <p className="font-mono text-[11px] tabular-nums text-ink-subtle">{record.created_at}</p>
            </td>

            {editable && (
                <td className="px-3 py-3.5 text-right">
                    <ActionsMenu
                        items={[
                            { label: "Editar", permission: "weekly-plan-tasks.execute", icon: <PencilIcon />, onClick: () => onEdit(record) },
                            { label: "Eliminar", permission: "weekly-plan-tasks.execute", icon: <Trash2Icon />, onClick: () => onDelete(record), danger: true },
                        ]}
                    />
                </td>
            )}
        </tr>
    )
}
