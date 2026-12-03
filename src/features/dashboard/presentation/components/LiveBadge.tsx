type Props = {
    count: number;
};

export function LiveBadge({ count }: Props) {
    const active = count > 0;

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${active ? 'bg-amber-50 text-amber-800 ring-amber-200' : 'bg-brand-soft text-brand-ink ring-brand/25'}`}>
            <span className="relative flex size-1.5">
                {active && <span className="absolute inline-flex size-full rounded-full bg-amber-500 opacity-60 motion-safe:animate-ping" />}
                <span className={`relative inline-flex size-1.5 rounded-full ${active ? 'bg-amber-500' : 'bg-brand'}`} />
            </span>
            {active ? `${count} abierto${count === 1 ? '' : 's'}` : 'Sin paros'}
        </span>
    );
}
