import { ClientRow, DashboardPanel, useDashboardClients, type DashboardRange } from "@/features/dashboard/dashboard";

type Props = {
    range: DashboardRange;
};

const HEADERS = ['Cliente', 'Tareas', 'Cajas', 'Libras'];

export function DashboardClientsSection({ range }: Props) {
    const { data, isLoading, isFetching, error } = useDashboardClients(range);
    const clients = data ?? [];

    return (
        <DashboardPanel
            title="Producción por cliente"
            description="Ordenados por cajas producidas; abre un cliente para ver sus SKUs"
            isLoading={isLoading}
            isRefreshing={isFetching && !isLoading}
            error={error}
            isEmpty={clients.length === 0}
            emptyMessage="Sin producción por cliente en este rango."
            skeletonRows={5}
        >
            <div className="hidden grid-cols-[minmax(0,1fr)_6rem_14rem_6rem] gap-6 border-b border-line bg-canvas px-5 py-2.5 sm:grid">
                {HEADERS.map((header, index) => (
                    <span key={header} className={`text-[10.5px] font-semibold uppercase tracking-[0.07em] text-ink-subtle ${index === 0 ? 'pl-7' : ''} ${index === HEADERS.length - 1 ? 'text-right' : ''}`}>
                        {header}
                    </span>
                ))}
            </div>
            <ul className="divide-y divide-line">
                {clients.map((client, index) => <ClientRow key={client.client_id ?? `none-${index}`} client={client} />)}
            </ul>
        </DashboardPanel>
    );
}
