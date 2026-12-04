import { buildComplianceSegments, formatInteger, type DashboardCompliance } from "@/features/dashboard/dashboard";

type Props = {
    compliance: DashboardCompliance;
};

export function ComplianceStatusBar({ compliance }: Props) {
    const segments = buildComplianceSegments(compliance);

    return (
        <div className="space-y-3">
            <div className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-canvas" aria-hidden="true">
                {segments.filter(segment => segment.width > 0).map(segment => (
                    <span
                        key={segment.key}
                        className={`h-full motion-safe:transition-[width] motion-safe:duration-700 ${segment.className}`}
                        style={{ width: `${segment.width}%` }}
                    />
                ))}
            </div>

            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                {segments.map(segment => (
                    <li key={segment.key} className="flex items-center gap-2 text-[13px]">
                        <span className={`size-2 rounded-sm ${segment.className}`} aria-hidden="true" />
                        <span className="text-ink-muted">{segment.label}</span>
                        <span className="font-semibold text-ink tabular-nums">{formatInteger(segment.count)}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
