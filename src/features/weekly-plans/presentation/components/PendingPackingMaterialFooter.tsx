import { BoxIcon } from "lucide-react";

type Props = {
    onDeliver: () => void;
}

export function PendingPackingMaterialFooter({ onDeliver }: Props) {
    return (
        <footer className="flex items-center justify-between gap-3 rounded-b-xl border-t border-orange-100 bg-orange-50/70 px-4 py-2">
            <p className="min-w-0 truncate text-[12px] font-medium text-orange-800">Esperando entrega de material</p>

            <button
                type="button"
                onClick={onDeliver}
                className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-orange-200 bg-surface px-3 text-[12.5px] font-semibold text-orange-800 transition-colors hover:border-orange-300 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            >
                <BoxIcon className="size-3.5" />
                Entregar
            </button>
        </footer>
    )
}
