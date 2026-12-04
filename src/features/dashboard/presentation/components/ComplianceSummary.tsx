import { buildComplianceSegments, ComplianceDonut, ComplianceStatusList, formatInteger, type DashboardCompliance } from "@/features/dashboard/dashboard";

type Props = {
    compliance: DashboardCompliance;
};

export function ComplianceSummary({ compliance }: Props) {
    const segments = buildComplianceSegments(compliance);

    return (
        <div className="flex flex-col items-center gap-8 border-b border-line px-6 py-6 sm:flex-row sm:items-center">
            <ComplianceDonut compliance={compliance} segments={segments} />

            <div className="w-full min-w-0 flex-1">
                <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-2xl font-semibold tracking-tight tabular-nums text-ink">{formatInteger(compliance.finished_tasks)}</span>
                    <span className="text-sm tabular-nums text-ink-muted">de {formatInteger(compliance.scheduled_tasks)} tareas programadas</span>
                </p>
                <div className="mt-3">
                    <ComplianceStatusList segments={segments} />
                </div>
            </div>
        </div>
    );
}
