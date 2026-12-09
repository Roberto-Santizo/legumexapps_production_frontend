import { formatNumber } from "@/features/shared/shared";
import { Undo2Icon } from "lucide-react";

type Props = {
    missingBoxes: number;
    onReturn: () => void;
}

export function PendingPackingMaterialReturnFooter({ missingBoxes, onReturn }: Props) {
    return (
        <footer className="flex items-center justify-between gap-3 rounded-b-xl border-t border-line bg-brand-soft/60 px-4 py-2">
            <p className="min-w-0 truncate text-[12px] font-medium text-brand-ink">
                Material por devolver · <span className="font-mono tabular-nums">{formatNumber(missingBoxes)}</span> cajas sin producir
            </p>

            <button
                type="button"
                onClick={onReturn}
                className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-brand/30 bg-surface px-3 text-[12.5px] font-semibold text-brand-ink transition-colors hover:border-brand/50 hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
                <Undo2Icon className="size-3.5" />
                Devolver
            </button>
        </footer>
    )
}
