import { Scale } from "lucide-react";

export function RecipientWeightNote() {
    return (
        <p className="-mt-4 flex items-center gap-2 rounded-lg border border-line bg-canvas px-3 py-2 text-[13px] text-ink-muted">
            <Scale className="size-4 shrink-0 text-brand" aria-hidden />
            <span>El peso se registra en <strong className="font-semibold text-ink">libras (LBS)</strong>, no en kilogramos.</span>
        </p>
    )
}
