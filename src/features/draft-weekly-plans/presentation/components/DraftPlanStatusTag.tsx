import { CheckCircle2 } from "lucide-react";

type Props = {
    confirmed: boolean;
}

export function DraftPlanStatusTag({ confirmed }: Props) {
    if (confirmed) return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-200">
            <CheckCircle2 className="size-3.5" />
            Confirmado
        </span>
    )

    return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-200">
            <span className="size-1.5 rounded-full bg-amber-500" />
            Pendiente de confirmar
        </span>
    )
}
