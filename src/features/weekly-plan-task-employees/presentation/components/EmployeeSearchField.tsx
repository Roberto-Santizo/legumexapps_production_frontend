import { SearchIcon, XIcon } from "lucide-react";

type Props = {
    value: string;
    onChange: (value: string) => void;
    label: string;
}

export function EmployeeSearchField({ value, onChange, label }: Props) {
    return (
        <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-ink-muted" aria-hidden="true" />

            <input
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
                placeholder="Nombre, código o posición"
                aria-label={label}
                className="h-13 w-full rounded-xl border border-line-strong bg-surface pl-11 pr-13 text-base text-ink transition-colors placeholder:text-ink-subtle focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/20 [&::-webkit-search-cancel-button]:hidden"
            />

            {value !== '' && (
                <button
                    type="button"
                    onClick={() => onChange('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-1 top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-ink-muted active:bg-canvas focus-visible:outline-2 focus-visible:outline-brand"
                >
                    <XIcon className="size-5" />
                </button>
            )}
        </div>
    )
}
