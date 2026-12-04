import { LineCodeLabel, ProgressCell, formatInteger, type DashboardLineCompliance } from "@/features/dashboard/dashboard";

type Props = {
    line: DashboardLineCompliance;
};

export function LineComplianceRow({ line }: Props) {
    return (
        <tr className="tbody-tr">
            <td className="tbody-td">
                <LineCodeLabel code={line.line_code} name={line.line_name} />
            </td>
            <td className="tbody-td">
                <ProgressCell produced={line.finished_tasks} planned={line.scheduled_tasks} pct={line.tasks_compliance_pct} unit="tareas" />
            </td>
            <td className="tbody-td">
                <ProgressCell produced={line.finished_boxes} planned={line.scheduled_boxes} pct={line.boxes_compliance_pct} unit="cajas" />
            </td>
            <td className={`tbody-td text-right tabular-nums ${line.in_progress_tasks > 0 ? 'font-semibold text-brand-ink' : 'text-ink-subtle'}`}>
                {formatInteger(line.in_progress_tasks)}
            </td>
            <td className={`tbody-td text-right tabular-nums ${line.pending_tasks > 0 ? 'font-semibold text-amber-800' : 'text-ink-subtle'}`}>
                {formatInteger(line.pending_tasks)}
            </td>
        </tr>
    );
}
