import { CheckCircle2Icon, SearchXIcon } from "lucide-react";

type Props = {
    query: string;
    matchesElsewhere: number;
    onShowActivities: () => void;
}

export function PoolEmptyState({ query, matchesElsewhere, onShowActivities }: Props) {
    const searching = query.trim() !== '';
    const Icon = searching ? SearchXIcon : CheckCircle2Icon;

    return (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-4 py-10 text-center">
            <Icon className="size-7 text-ink-muted" aria-hidden="true" />

            <p className="text-base font-medium text-ink">
                {searching ? `Nadie por asignar coincide con «${query.trim()}»` : 'No queda nadie por asignar'}
            </p>

            {(!searching || matchesElsewhere > 0) && (
                <button
                    type="button"
                    onClick={onShowActivities}
                    className="min-h-12 cursor-pointer touch-manipulation rounded-xl border border-line-strong bg-surface px-5 text-sm font-semibold text-brand-ink active:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                    {searching ? `Ver ${matchesElsewhere} en actividades` : 'Ver actividades'}
                </button>
            )}
        </div>
    )
}
