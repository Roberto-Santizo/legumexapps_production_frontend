import { InfoIcon } from "lucide-react";

type Props = {
    message: string;
}

export function PackingMaterialReturnUnavailable({ message }: Props) {
    return (
        <div className="flex items-start gap-3 rounded-xl border border-line bg-canvas p-5">
            <InfoIcon className="mt-0.5 size-4 shrink-0 text-ink-muted" />
            <p className="text-[13px] text-ink">{message}</p>
        </div>
    )
}
