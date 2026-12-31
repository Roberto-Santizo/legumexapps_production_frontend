import { CheckIcon, LoaderCircleIcon } from "lucide-react";

type Props = {
    selected: boolean;
    pending: boolean;
}

export function EmployeeTileMark({ selected, pending }: Props) {
    if (pending) return <LoaderCircleIcon className="size-6 shrink-0 animate-spin text-ink-muted motion-reduce:animate-none" aria-label="Guardando" />;

    return (
        <span
            aria-hidden="true"
            className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors motion-reduce:transition-none ${selected ? 'border-brand bg-brand text-surface' : 'border-line-strong bg-surface'}`}
        >
            {selected && <CheckIcon className="size-4" strokeWidth={3} />}
        </span>
    )
}
