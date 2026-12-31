type SegmentedOption<T extends string> = {
    id: T;
    label: string;
    count?: number;
}

type Props<T extends string> = {
    label: string;
    options: SegmentedOption<T>[];
    value: T;
    onChange: (value: T) => void;
}

export function SegmentedTabs<T extends string>({ label, options, value, onChange }: Props<T>) {
    return (
        <div role="group" aria-label={label} className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-line p-1">
            {options.map((option) => {
                const active = option.id === value;

                return (
                    <button
                        key={option.id}
                        type="button"
                        onClick={() => onChange(option.id)}
                        aria-pressed={active}
                        className={`flex min-h-11 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand motion-reduce:transition-none ${active ? 'bg-surface text-brand-ink shadow-sm' : 'text-ink-muted'}`}
                    >
                        <span className="truncate">{option.label}</span>
                        {option.count !== undefined && <span className="font-mono tabular-nums">{option.count}</span>}
                    </button>
                );
            })}
        </div>
    )
}
