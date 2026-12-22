type Props = {
    role: string;
    name: string;
    signature: string;
}

export function TransactionSignature({ role, name, signature }: Props) {
    return (
        <figure className="flex flex-col gap-2 rounded-lg border border-line p-3">
            <div className="flex h-20 items-center justify-center rounded-md bg-canvas">
                <img src={signature} alt={`Firma de ${name}`} className="max-h-16 object-contain" />
            </div>

            <figcaption className="leading-tight">
                <p className="text-[11px] text-ink-subtle">{role}</p>
                <p className="truncate text-[13px] font-medium text-ink">{name}</p>
            </figcaption>
        </figure>
    )
}
