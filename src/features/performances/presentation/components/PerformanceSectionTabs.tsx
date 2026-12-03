import { type PerformanceSectionTab, type PerformanceSectionTabItem } from "@/features/performances/performances";

type Props = {
    tabs: readonly PerformanceSectionTabItem[];
    value?: PerformanceSectionTab;
    onChange: (tab: PerformanceSectionTab) => void;
}

export function PerformanceSectionTabs({ tabs, value, onChange }: Props) {
    return (
        <div className="flex gap-1 overflow-x-auto border-b border-line" role="tablist" aria-label="Configuración del SKU de línea">
            {tabs.map(item => (
                <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={value === item.id}
                    className="-mb-px min-h-11 cursor-pointer whitespace-nowrap border-b-2 border-transparent px-4 text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-selected:border-brand aria-selected:font-semibold aria-selected:text-ink"
                    onClick={() => onChange(item.id)}
                >
                    {item.label}
                </button>
            ))}
        </div>
    )
}
