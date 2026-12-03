import { XIcon } from "lucide-react";

type Props = {
    hasFilters: boolean;
    searching: boolean;
    onClear: () => void;
}

export function TasksFiltersFooter({ hasFilters, searching, onClear }: Props) {
    return (
        <div className="flex h-5 items-center justify-between text-xs text-ink-subtle">
            <span className="tabular-nums" aria-live="polite">
                {searching ? 'Buscando…' : ''}
            </span>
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
    );
}
