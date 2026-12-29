import type { ReactNode } from "react";
import { type LineSectionTab, type LineSectionTabItem } from "@/features/lines/lines";

type Props = {
    tabs: readonly LineSectionTabItem[];
    value?: LineSectionTab;
    onChange: (tab: LineSectionTab) => void;
    action?: ReactNode;
}

export function LineSectionTabs({ tabs, value, onChange, action }: Props) {
    return (
        <div className="flex flex-col-reverse gap-3 border-b border-line md:flex-row md:items-end md:justify-between">
            <div className="-mb-px flex min-w-0 gap-1 overflow-x-auto" role="tablist" aria-label="Configuración de la línea">
                {tabs.map(item => (
                    <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={value === item.id}
                        className="min-h-11 cursor-pointer whitespace-nowrap border-b-2 border-transparent px-4 text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-selected:border-brand aria-selected:font-semibold aria-selected:text-ink"
                        onClick={() => onChange(item.id)}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
            {action && <div className="shrink-0 md:pb-2">{action}</div>}
        </div>
    )
}
