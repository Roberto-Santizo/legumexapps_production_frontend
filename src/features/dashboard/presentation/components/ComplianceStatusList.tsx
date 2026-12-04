import { formatInteger, type ComplianceSegment } from "@/features/dashboard/dashboard";

type Props = {
    segments: ComplianceSegment[];
};

export function ComplianceStatusList({ segments }: Props) {
    return (
        <ul className="divide-y divide-line">
            {segments.map(segment => (
                <li key={segment.key} className="flex items-center gap-3 py-2.5 text-sm">
                    <span className={`size-2.5 shrink-0 rounded-sm ${segment.className}`} aria-hidden="true" />
                    <span className="flex-1 text-ink-muted">{segment.label}</span>
                    <span className="font-semibold tabular-nums text-ink">{formatInteger(segment.count)}</span>
                    <span className="w-12 text-right text-xs tabular-nums text-ink-subtle">{Math.round(segment.width)}%</span>
                </li>
            ))}
        </ul>
    );
}
