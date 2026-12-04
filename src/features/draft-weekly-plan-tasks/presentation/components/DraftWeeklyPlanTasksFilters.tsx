import { MapPinIcon, XIcon } from "lucide-react";
import { AsyncSelectFilter, type Option } from "@/features/shared/shared";
import { searchLineNameOptions } from "@/features/lines/lines";
import { searchSkuCodeOptions } from "@/features/skus/skus";

type Props = {
    selectedLine: Option | null;
    selectedSku: Option | null;
    destinationSearch: string;
    hasFilters: boolean;
    statusLabel: string;
    onLineChange: (option: Option | null) => void;
    onSkuChange: (option: Option | null) => void;
    onDestinationSearchChange: (destination: string) => void;
    onClear: () => void;
}

export function DraftWeeklyPlanTasksFilters({ selectedLine, selectedSku, destinationSearch, hasFilters, statusLabel, onLineChange, onSkuChange, onDestinationSearchChange, onClear }: Props) {
    return (
        <div className="space-y-2 border-b border-line pb-3">
            <AsyncSelectFilter
                label="Línea"
                queryKey="searchLineNameOptions"
                search={searchLineNameOptions}
                value={selectedLine}
                onChange={onLineChange}
                placeholder="Todas las líneas"
                noOptionsMessage="Ninguna línea coincide con ese nombre"
                requiredPermission="lines.view"
            />

            <AsyncSelectFilter
                label="SKU"
                queryKey="searchSkuCodeOptions"
                search={searchSkuCodeOptions}
                value={selectedSku}
                onChange={onSkuChange}
                placeholder="Todos los SKUs"
                noOptionsMessage="Ningún SKU coincide con ese código"
                requiredPermission="skus.view"
            />

            <label className="relative block">
                <span className="sr-only">Destino</span>
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-subtle">
                    <MapPinIcon className="size-4" />
                </span>
                <input
                    type="search"
                    value={destinationSearch}
                    onChange={e => onDestinationSearchChange(e.target.value)}
                    placeholder="Buscar destino"
                    className="w-full rounded-lg border border-line bg-canvas py-1.5 pl-9 pr-3 text-sm text-ink transition placeholder:text-ink-subtle focus:border-brand focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand/10"
                />
            </label>

            <div className="flex h-5 items-center justify-between text-xs text-ink-subtle">
                <span className="tabular-nums" aria-live="polite">{statusLabel}</span>
                {hasFilters && (
                    <button
                        type="button"
                        onClick={onClear}
                        className="inline-flex cursor-pointer items-center gap-1 rounded text-ink-muted transition hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
                    >
                        <XIcon className="size-3.5" />
                        Limpiar filtros
                    </button>
                )}
            </div>
        </div>
    );
}
