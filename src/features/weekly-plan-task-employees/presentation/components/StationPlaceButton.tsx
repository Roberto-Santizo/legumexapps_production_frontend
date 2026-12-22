import { CornerDownRightIcon } from "lucide-react";

type Props = {
    onPlace: () => void;
}

export function StationPlaceButton({ onPlace }: Props) {
    return (
        <button
            type="button"
            onClick={onPlace}
            className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-brand px-4 text-sm font-semibold text-surface transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
        >
            <CornerDownRightIcon className="size-4" aria-hidden="true" />
            Colocar aquí
        </button>
    )
}
