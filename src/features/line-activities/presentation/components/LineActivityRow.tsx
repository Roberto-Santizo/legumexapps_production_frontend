import type { LineActivity } from "@/features/line-activities/line-activities";
import { Trash2Icon } from "lucide-react";
import { Can } from "@/features/shared/shared";

type Props = {
    item: LineActivity;
    busy: boolean;
    onRemove: () => void;
}

export function LineActivityRow({ item, busy, onRemove }: Props) {
    return (
        <li className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-canvas/60">
            <p className="min-w-0 flex-1 truncate text-sm font-medium tracking-wide text-ink">{item.activity}</p>

            <span className="shrink-0 font-mono text-xs text-ink-muted">{item.unit}</span>

            <Can permission="lines.manage">
                <button
                    type="button"
                    className="shrink-0 cursor-pointer rounded-md p-1.5 text-ink-subtle transition-colors hover:bg-canvas hover:text-red-600 focus-visible:outline-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-30"
                    onClick={onRemove}
                    disabled={busy}
                    aria-label={`Quitar ${item.activity}`}
                    title="Quitar de la línea"
                >
                    <Trash2Icon className="size-4" />
                </button>
            </Can>
        </li>
    )
}
