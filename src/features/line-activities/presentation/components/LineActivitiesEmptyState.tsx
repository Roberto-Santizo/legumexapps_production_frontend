import { CustomFilledButton, Can } from "@/features/shared/shared";
import { HardHatIcon } from "lucide-react";

type Props = {
    onAdd: () => void;
}

export function LineActivitiesEmptyState({ onAdd }: Props) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line-strong bg-surface px-5 py-10 text-center">
            <HardHatIcon className="size-6 text-ink-subtle" />
            <div>
                <p className="text-sm font-medium text-ink">Línea sin actividades</p>
                <p className="mt-1 text-sm text-ink-muted">Asigna las actividades que se realizan en la línea para poder crear posiciones y ubicar al personal.</p>
            </div>
            <Can permission="lines.manage">
                <CustomFilledButton label="Asignar actividad" type="button" onClick={onAdd} />
            </Can>
        </div>
    )
}
