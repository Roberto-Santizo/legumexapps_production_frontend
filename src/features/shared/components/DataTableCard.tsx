import { CustomFilledButton, exportToExcel, formatNumber, type BarChartDatum } from "@/features/shared/shared";
import { Download } from "lucide-react";

interface DataTableCardProps {
    title: string;
    data: BarChartDatum[];
    labelHeader: string;
    valueHeader: string;
    emptyMessage?: string;
}

export function DataTableCard({ title, data, labelHeader, valueHeader, emptyMessage = "Sin registros para mostrar" }: DataTableCardProps) {
    const handleExportToExcel = () => {
        exportToExcel<BarChartDatum>({
            fileName: title,
            sheetName: title,
            columns: [
                { header: labelHeader, key: "label" },
                { header: valueHeader, key: "value" },
            ],
            data,
        });
    };

    return (
        <div className="overflow-hidden rounded-3xl border border-line/70 bg-surface shadow-sm transition-all duration-300 hover:shadow-md">
            <div className="flex items-center justify-between gap-4 border-b border-line/70 bg-canvas/30 px-4 py-4 sm:px-6 sm:py-5">
                <div>
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                        {title}
                    </h3>

                    <p className="mt-1 text-xs text-ink-muted">
                        {data.length} {data.length === 1 ? "registro" : "registros"}
                    </p>
                </div>

                <CustomFilledButton
                    label="Exportar"
                    type="button"
                    icon={<Download className="size-4" />}
                    onClick={handleExportToExcel}
                    disabled={data.length === 0}
                    isLoading={false}
                />
            </div>

            {data.length === 0 ? (
                <p className="px-6 py-10 text-center text-sm text-ink-muted">
                    {emptyMessage}
                </p>
            ) : (
                <div className="max-h-96 overflow-auto">
                    <table className="table">
                        <thead className="thead">
                            <tr>
                                <th className="thead-th">{labelHeader}</th>
                                <th className="thead-th text-right">{valueHeader}</th>
                            </tr>
                        </thead>

                        <tbody className="tbody">
                            {data.map((item) => (
                                <tr key={item.label} className="tbody-tr">
                                    <td className="tbody-td">{item.label}</td>
                                    <td className="tbody-td text-right font-medium tabular-nums">{formatNumber(item.value)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
