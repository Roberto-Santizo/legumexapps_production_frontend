import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatInteger, formatPercent, getVisibleComplianceSegments, PIE_TOOLTIP_STYLE, PIE_TRACK_COLOR, type ComplianceSegment, type DashboardCompliance } from "@/features/dashboard/dashboard";

type Props = {
    compliance: DashboardCompliance;
    segments: ComplianceSegment[];
};

export function ComplianceDonut({ compliance, segments }: Props) {
    const visibleSegments = getVisibleComplianceSegments(segments);

    return (
        <div
            className="relative size-50 shrink-0"
            role="img"
            aria-label={`${formatInteger(compliance.finished_tasks)} de ${formatInteger(compliance.scheduled_tasks)} tareas finalizadas`}
        >
            <ResponsiveContainer>
                <PieChart>
                    <Pie data={[{ value: 1 }]} dataKey="value" innerRadius="64%" outerRadius="100%" stroke="none" fill={PIE_TRACK_COLOR} isAnimationActive={false} />
                    <Pie
                        data={visibleSegments}
                        dataKey="count"
                        nameKey="label"
                        innerRadius="64%"
                        outerRadius="100%"
                        stroke="#ffffff"
                        strokeWidth={2}
                        startAngle={90}
                        endAngle={-270}
                    >
                        {visibleSegments.map(segment => <Cell key={segment.key} fill={segment.color} />)}
                    </Pie>
                    <Tooltip formatter={(value) => formatInteger(Number(value))} contentStyle={PIE_TOOLTIP_STYLE} />
                </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[34px] font-semibold leading-none tracking-tight tabular-nums text-ink">{formatPercent(compliance.tasks_compliance_pct)}</span>
                <span className="mt-1.5 text-xs text-ink-muted">finalizadas</span>
            </div>
        </div>
    );
}
