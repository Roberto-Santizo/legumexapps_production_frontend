import { formatPercent, getProgressToneClass } from "@/features/dashboard/dashboard";

type Props = {
    value: number | null;
    className?: string;
};

export function PercentValue({ value, className = '' }: Props) {
    return (
        <span className={`font-semibold tabular-nums ${getProgressToneClass(value)} ${className}`}>
            {formatPercent(value)}
        </span>
    );
}
