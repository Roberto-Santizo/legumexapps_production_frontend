import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { ChevronRight } from "lucide-react";
import { ClientSkuRow, PercentValue, ProgressCell, formatCount, formatInteger, type DashboardClient } from "@/features/dashboard/dashboard";

type Props = {
    client: DashboardClient;
};

export function ClientRow({ client }: Props) {
    return (
        <Disclosure as="li">
            <DisclosureButton className="group grid w-full grid-cols-1 gap-3 px-5 py-3.5 text-left transition-colors hover:bg-brand-soft/50 focus-visible:bg-brand-soft/50 focus-visible:outline-none data-open:bg-canvas/60 sm:grid-cols-[minmax(0,1fr)_6rem_14rem_6rem] sm:items-center sm:gap-6">
                <div className="flex min-w-0 items-center gap-3">
                    <ChevronRight className="size-4 shrink-0 text-ink-subtle transition-transform group-data-open:rotate-90" aria-hidden="true" />
                    <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-semibold text-ink">{client.client_name ?? 'Sin cliente'}</p>
                        <p className="text-xs text-ink-muted">{formatCount(client.skus.length, 'SKU', 'SKUs')}</p>
                    </div>
                </div>
                <p className="text-[13px] tabular-nums text-ink-muted">
                    {formatInteger(client.finished_tasks)} / {formatInteger(client.tasks_count)} tareas
                </p>
                <ProgressCell produced={client.produced_boxes} planned={client.planned_boxes} pct={client.boxes_progress_pct} unit="cajas" />
                <p className="text-[13px] sm:text-right">
                    <PercentValue value={client.pounds_progress_pct} />
                    <span className="ml-1 text-xs text-ink-subtle">lb</span>
                </p>
            </DisclosureButton>

            <DisclosurePanel as="ul" className="divide-y divide-line border-t border-line bg-canvas/40">
                {client.skus.map(sku => <ClientSkuRow key={sku.sku_id} sku={sku} />)}
            </DisclosurePanel>
        </Disclosure>
    );
}
