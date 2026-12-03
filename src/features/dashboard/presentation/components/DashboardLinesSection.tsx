import { DashboardLineRow, DashboardPanel, formatCount, useDashboardLines, type DashboardRange } from "@/features/dashboard/dashboard";

type Props = {
    range: DashboardRange;
};

const HEADERS = [
    { label: 'Línea', align: 'text-left' },
    { label: 'Tareas', align: 'text-left' },
    { label: 'Cajas', align: 'text-left' },
    { label: 'Libras', align: 'text-left' },
    { label: 'Eficiencia de horas', align: 'text-left' },
    { label: 'Tiempo muerto', align: 'text-right' },
    { label: 'Merma', align: 'text-right' },
];

export function DashboardLinesSection({ range }: Props) {
    const { data, isLoading, isFetching, error } = useDashboardLines(range);
    const lines = data ?? [];

    return (
        <DashboardPanel
            title="Desempeño por línea"
            description={data ? `${formatCount(lines.length, 'línea', 'líneas')} con tareas en el rango` : undefined}
            isLoading={isLoading}
            isRefreshing={isFetching && !isLoading}
            error={error}
            isEmpty={lines.length === 0}
            emptyMessage="Ninguna línea tiene tareas en este rango."
            skeletonRows={5}
        >
            <div className="overflow-x-auto">
                <table className="table">
                    <thead className="thead">
                        <tr>
                            {HEADERS.map(header => (
                                <th key={header.label} className={`thead-th ${header.align}`}>{header.label}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="tbody">
                        {lines.map(line => <DashboardLineRow key={line.line_id} line={line} />)}
                    </tbody>
                </table>
            </div>
        </DashboardPanel>
    );
}
