import { Can } from "@/features/shared/shared";
import { ModalCopyLineConfiguration, type Line } from "@/features/lines/lines";
import { CopyIcon } from "lucide-react";
import { useState } from "react";

type Props = {
    line: Line;
}

export function CopyLineConfigurationAction({ line }: Props) {
    const [open, setOpen] = useState(false);

    return (
        <Can permission="lines.manage">
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-line-strong bg-surface px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
                <CopyIcon className="size-4" />
                Copiar configuración
            </button>

            <ModalCopyLineConfiguration open={open} close={() => setOpen(false)} line={line} />
        </Can>
    )
}
