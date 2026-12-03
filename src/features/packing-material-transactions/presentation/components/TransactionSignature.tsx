import { getTransactionSignatureUrl } from "@/features/packing-material-transactions/packing-material-transactions";

type Props = {
    role: string;
    name: string;
    signature: string;
}

export function TransactionSignature({ role, name, signature }: Props) {
    const url = getTransactionSignatureUrl(signature);

    return (
        <figure className="flex flex-col gap-2 rounded-lg border border-line p-3">
            <div className="flex h-20 items-center justify-center rounded-md bg-canvas">
                {url
                    ? <img src={url} alt={`Firma de ${name}`} className="max-h-16 object-contain" />
                    : <span className="text-[12px] text-ink-subtle">Sin firma</span>}
            </div>

            <figcaption className="leading-tight">
                <p className="text-[11px] text-ink-subtle">{role}</p>
                <p className="truncate text-[13px] font-medium text-ink">{name}</p>
            </figcaption>
        </figure>
    )
}
