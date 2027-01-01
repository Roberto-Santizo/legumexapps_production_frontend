import { formatPounds } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";

type Props = {
    label: string;
    value: number;
    detail?: string | null;
    emphasis?: boolean;
}

export function ProductWeightTerm({ label, value, detail, emphasis = false }: Props) {
    const negative = value < 0;

    return (
        <div className="min-w-0">
            <p className="h-4 truncate font-mono text-[10px] uppercase leading-4 tracking-[0.18em] text-ink-subtle">{label}</p>
            <p
                className={`truncate font-mono text-[13px] leading-7 tabular-nums sm:text-lg ${emphasis ? 'font-semibold' : ''} ${negative ? 'text-[#a3402f]' : emphasis ? 'text-ink' : 'text-ink-muted'}`}
            >
                {formatPounds(value)}
            </p>
            <p className="h-4 truncate font-mono text-[11px] leading-4 tabular-nums text-ink-subtle">{detail}</p>
        </div>
    )
}
