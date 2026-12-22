import { CustomFilledButton, Can } from "@/features/shared/shared";
import { lineActivitiesCountLabel } from "@/features/line-activities/line-activities";
import { HardHatIcon, PlusIcon } from "lucide-react";

type Props = {
    count: number;
    onAdd: () => void;
}

export function LineActivitiesHeader({ count, onAdd }: Props) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4">
            <div className="flex items-center gap-4">
                <HardHatIcon className="size-4 text-ink-subtle" />
                <div>
                    <h3 className="text-sm font-semibold text-ink">Actividades</h3>
                    <p className="mt-0.5 text-xs text-ink-muted">
                        {count > 0
                            ? `${lineActivitiesCountLabel(count)} para las posiciones y el personal de la línea`
                            : 'Trabajos que se realizan en la línea'}
                    </p>
                </div>
            </div>

            {count > 0 && (
                <Can permission="lines.manage">
                    <CustomFilledButton label="Asignar actividad" type="button" icon={<PlusIcon className="size-4" />} onClick={onAdd} />
                </Can>
            )}
        </div>
    )
}
