import { RECIPIENT_WEIGHT_UNIT, formatRecipientWeight } from "@/features/recipients/recipients";

type Props = {
    weight: number;
    className?: string;
}

export function RecipientWeightValue({ weight, className }: Props) {
    return (
        <span className={`inline-flex items-baseline gap-1.5 font-mono tabular-nums ${className ?? ""}`}>
            {formatRecipientWeight(weight)}
            <abbr title="Libras" className="text-[0.7em] font-semibold tracking-wider text-ink-subtle no-underline">
                {RECIPIENT_WEIGHT_UNIT}
            </abbr>
        </span>
    )
}
