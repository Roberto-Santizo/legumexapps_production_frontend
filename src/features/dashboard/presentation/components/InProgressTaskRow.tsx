import { LineCodeLabel, OpenTimeoutChip, ProgressCell, TaskProductLabel, formatDecimal, type DashboardInProgressTask } from "@/features/dashboard/dashboard";

type Props = {
    task: DashboardInProgressTask;
};

export function InProgressTaskRow({ task }: Props) {
    return (
        <tr className={`tbody-tr ${task.open_timeout ? 'bg-amber-50/40' : ''}`}>
            <td className="tbody-td">
                <LineCodeLabel code={task.line_code} name={task.line_name} />
            </td>
            <td className="tbody-td">
                <TaskProductLabel taskId={task.id} skuCode={task.sku_code} productName={task.product_name} clientName={task.client_name} />
            </td>
            <td className="tbody-td">
                <ProgressCell
                    produced={task.elapsed_hours ?? 0}
                    planned={task.planned_hours}
                    pct={task.hours_progress_pct}
                    unit="h"
                    format={formatDecimal}
                    tone="delay"
                />
            </td>
            <td className="tbody-td">
                <ProgressCell produced={task.recorded_pounds} planned={task.planned_pounds} pct={task.pounds_progress_pct} unit="lb" />
            </td>
            <td className="tbody-td">
                <OpenTimeoutChip timeout={task.open_timeout} />
            </td>
        </tr>
    );
}
