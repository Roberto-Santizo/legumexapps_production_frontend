import type { ReactNode } from "react";

type Props = {
    label: string;
    value: ReactNode;
    detail?: string;
};

export function SummaryFact({ label, value, detail }: Props) {
    return (
        <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-[13px] text-ink-muted">{label}</dt>
            <dd className="text-right">
                <span className="text-[15px] font-semibold text-ink tabular-nums">{value}</span>
                {detail && <span className="ml-1.5 text-xs text-ink-subtle tabular-nums">{detail}</span>}
            </dd>
        </div>
    );
}
