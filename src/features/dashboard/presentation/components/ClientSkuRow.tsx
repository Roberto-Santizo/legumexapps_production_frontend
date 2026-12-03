import { PercentValue, ProgressCell, formatInteger, type DashboardClientSku } from "@/features/dashboard/dashboard";

type Props = {
    sku: DashboardClientSku;
};

export function ClientSkuRow({ sku }: Props) {
    return (
        <li className="grid grid-cols-1 gap-3 py-3 pl-12 pr-5 sm:grid-cols-[minmax(0,1fr)_6rem_14rem_6rem] sm:items-center sm:gap-6">
            <div className="min-w-0">
                <p className="font-mono text-[12px] font-semibold text-ink">{sku.sku_code}</p>
                <p className="truncate text-xs text-ink-muted">{sku.product_name}</p>
            </div>
            <p className="text-[13px] tabular-nums text-ink-muted">
                {formatInteger(sku.finished_tasks)} / {formatInteger(sku.tasks_count)} tareas
            </p>
            <ProgressCell produced={sku.produced_boxes} planned={sku.planned_boxes} pct={sku.boxes_progress_pct} unit="cajas" />
            <p className="text-[13px] sm:text-right">
                <PercentValue value={sku.pounds_progress_pct} />
                <span className="ml-1 text-xs text-ink-subtle">lb</span>
            </p>
        </li>
    );
}
