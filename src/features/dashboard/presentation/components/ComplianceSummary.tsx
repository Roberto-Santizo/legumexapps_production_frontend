import { ComplianceStatusBar, ProductionMeterBlock, type DashboardCompliance } from "@/features/dashboard/dashboard";

type Props = {
    compliance: DashboardCompliance;
};

export function ComplianceSummary({ compliance }: Props) {
    return (
        <div className="grid border-b border-line lg:grid-cols-2">
            <div className="border-b border-line px-6 py-6 lg:border-b-0 lg:border-r">
                <ProductionMeterBlock
                    label="Tareas finalizadas"
                    unit="programadas"
                    produced={compliance.finished_tasks}
                    planned={compliance.scheduled_tasks}
                    pct={compliance.tasks_compliance_pct}
                />
            </div>

            <div className="px-6 py-6">
                <ProductionMeterBlock
                    label="Cajas finalizadas"
                    unit="cajas programadas"
                    produced={compliance.finished_boxes}
                    planned={compliance.scheduled_boxes}
                    pct={compliance.boxes_compliance_pct}
                />
            </div>

            <div className="border-t border-line px-6 py-5 lg:col-span-2">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">Tareas programadas por estado</p>
                <ComplianceStatusBar compliance={compliance} />
            </div>
        </div>
    );
}
