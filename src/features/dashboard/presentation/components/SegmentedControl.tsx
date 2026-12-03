type Option<T extends string> = {
    value: T;
    label: string;
};

type Props<T extends string> = {
    label: string;
    options: Option<T>[];
    value: T;
    onChange: (value: T) => void;
};

export function SegmentedControl<T extends string>({ label, options, value, onChange }: Props<T>) {
    return (
        <div className="flex rounded-lg bg-canvas p-0.5" role="group" aria-label={label}>
            {options.map(option => {
                const active = option.value === value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChange(option.value)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand ${active ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'}`}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}
