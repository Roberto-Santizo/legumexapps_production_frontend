import { formatPercent, getElapsedToneClass, getProgressToneClass } from "@/features/dashboard/dashboard";

type Props = {
    value: number | null;
    className?: string;
    kind?: 'progress' | 'elapsed';
};

export function PercentValue({ value, className = '', kind = 'progress' }: Props) {
    const toneClass = kind === 'elapsed' ? getElapsedToneClass(value) : getProgressToneClass(value);

    return (
        <span className={`font-semibold tabular-nums ${toneClass} ${className}`}>
            {formatPercent(value)}
        </span>
    );
}
