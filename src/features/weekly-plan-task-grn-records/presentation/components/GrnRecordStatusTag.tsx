import { LockIcon } from "lucide-react";

type Props = {
    closed: boolean;
}

const TAG_CLASS = 'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ring-1 ring-inset';

export function GrnRecordStatusTag({ closed }: Props) {
    if (closed) return (
        <span className={`${TAG_CLASS} bg-canvas text-ink-muted ring-line-strong`}>
            <LockIcon className="size-3" aria-hidden="true" />
            Cerrado
        </span>
    );

    return (
        <span className={`${TAG_CLASS} bg-brand-soft text-brand-ink ring-brand/25`}>
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            Abierto
        </span>
    )
}
