import { LineCodeLabel, PercentValue, ProgressCell, TaskProductLabel, formatDateTime, formatHours, formatPounds, type DashboardFinishedTask } from "@/features/dashboard/dashboard";

type Props = {
    task: DashboardFinishedTask;
};

export function FinishedTaskRow({ task }: Props) {
    return (
        <tr className="tbody-tr">
            <td className="tbody-td">
                <LineCodeLabel code={task.line_code} name={task.line_name} />
            </td>
            <td className="tbody-td">
                <TaskProductLabel taskId={task.id} skuCode={task.sku_code} productName={task.product_name} clientName={task.client_name} />
            </td>
            <td className="tbody-td">
                <ProgressCell produced={task.produced_boxes} planned={task.boxes} pct={task.boxes_progress_pct} unit="cajas" />
            </td>
            <td className="tbody-td tabular-nums">
                <PercentValue value={task.hours_efficiency_pct} />
                <span className="mt-0.5 block text-xs text-ink-subtle">
                    {formatHours(task.planned_hours)} plan · {formatHours(task.actual_hours)} real
                </span>
            </td>
            <td className={`tbody-td text-right tabular-nums ${task.timeout_hours > 0 ? 'font-semibold text-amber-800' : 'text-ink-subtle'}`}>
                {formatHours(task.timeout_hours)}
            </td>
            <td className="tbody-td text-right tabular-nums text-ink-muted">
                {formatPounds(task.waste_pounds)}
            </td>
            <td className="tbody-td text-right text-xs tabular-nums text-ink-muted">
                {formatDateTime(task.end_date)}
            </td>
        </tr>
    );
}
