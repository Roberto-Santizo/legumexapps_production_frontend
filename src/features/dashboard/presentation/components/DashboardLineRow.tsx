import { LineCodeLabel, PercentValue, ProgressCell, formatHours, formatInteger, formatPounds, type DashboardLine } from "@/features/dashboard/dashboard";

type Props = {
    line: DashboardLine;
};

export function DashboardLineRow({ line }: Props) {
    return (
        <tr className="tbody-tr">
            <td className="tbody-td">
                <LineCodeLabel code={line.line_code} name={line.line_name} />
            </td>
            <td className="tbody-td tabular-nums">
                <span className="font-semibold">{formatInteger(line.finished_tasks)}</span>
                <span className="text-ink-subtle"> / {formatInteger(line.tasks_count)}</span>
                {line.in_progress_tasks > 0 && (
                    <span className="mt-0.5 block text-xs text-brand-ink">{formatInteger(line.in_progress_tasks)} en progreso</span>
                )}
            </td>
            <td className="tbody-td">
                <ProgressCell produced={line.produced_boxes} planned={line.planned_boxes} pct={line.boxes_progress_pct} unit="cajas" />
            </td>
            <td className="tbody-td">
                <ProgressCell produced={line.recorded_pounds} planned={line.planned_pounds} pct={line.pounds_progress_pct} unit="lb" />
            </td>
            <td className="tbody-td tabular-nums">
                <PercentValue value={line.hours_efficiency_pct} />
                <span className="mt-0.5 block text-xs text-ink-subtle">
                    {formatHours(line.finished_planned_hours)} plan · {formatHours(line.actual_hours)} real
                </span>
            </td>
            <td className={`tbody-td text-right tabular-nums ${line.timeout_hours > 0 ? 'font-semibold text-amber-800' : 'text-ink-subtle'}`}>
                {formatHours(line.timeout_hours)}
            </td>
            <td className="tbody-td text-right tabular-nums text-ink-muted">
                {formatPounds(line.waste_pounds)}
            </td>
        </tr>
    );
}
