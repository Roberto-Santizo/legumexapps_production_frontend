import { Drawer, FiltersForm, type FilterField } from "@/features/shared/shared";
import { FilterIcon } from "lucide-react";

type FiltersDrawerProps<T extends Record<string, string>> = {
    open: boolean;
    close: () => void;
    fields: FilterField<T>[];
    filters: T;
    setFilters: (values: Partial<T>) => void;
    clearFilters: () => void;
    title?: string;
};

type FiltersButtonProps<T extends Record<string, string>> = {
    filters: T;
    onClick: () => void;
    label?: string;
};

const countActiveFilters = (filters: Record<string, string>) => Object.values(filters).filter(value => value !== '' && value != null).length;

export function FiltersButton<T extends Record<string, string>>({ filters, onClick, label = "Filtros" }: FiltersButtonProps<T>) {
    const active = countActiveFilters(filters);

    return (
        <button
            type="button"
            onClick={onClick}
            className="relative inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand-strong hover:shadow-md active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand/20 focus:ring-offset-2 cursor-pointer"
        >
            <FilterIcon className="h-4 w-4" />
            <span>{label}</span>
            {active > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold tabular-nums text-ink">
                    {active}
                </span>
            )}
        </button>
    );
}

export function FiltersDrawer<T extends Record<string, string>>({ open, close, fields, filters, setFilters, clearFilters, title = "Filtros" }: FiltersDrawerProps<T>) {
    return (
        <Drawer drawer={open} closeDrawer={close} title={title}>
            <FiltersForm
                key={JSON.stringify(filters)}
                close={close}
                fields={fields}
                filters={filters}
                setFilters={setFilters}
                clearFilters={clearFilters}
            />
        </Drawer>
    );
}
