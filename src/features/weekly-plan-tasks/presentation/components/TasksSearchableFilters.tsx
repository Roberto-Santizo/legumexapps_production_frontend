import { AsyncSelectFilter, type Option } from "@/features/shared/shared";
import { searchLineOptions } from "@/features/lines/lines";
import { searchSkuCodeOptions } from "@/features/skus/skus";
import { TasksFiltersFooter } from "./TasksFiltersFooter";

type Props = {
    selectedLine: Option | null;
    selectedSku: Option | null;
    hasFilters: boolean;
    searching: boolean;
    onLineChange: (option: Option | null) => void;
    onSkuChange: (option: Option | null) => void;
    onClear: () => void;
}

export function TasksSearchableFilters({ selectedLine, selectedSku, hasFilters, searching, onLineChange, onSkuChange, onClear }: Props) {
    return (
        <div className="mb-6 space-y-2">
            <div className="grid gap-2 sm:grid-cols-2">
                <AsyncSelectFilter
                    label="Línea"
                    queryKey="searchLineOptions"
                    search={searchLineOptions}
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
            </div>

            <TasksFiltersFooter hasFilters={hasFilters} searching={searching} onClear={onClear} />
        </div>
    );
}
