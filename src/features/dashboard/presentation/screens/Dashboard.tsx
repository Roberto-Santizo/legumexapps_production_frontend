import { usePermissions } from "@/features/shared/shared";
import { DASHBOARD_PERMISSION, DashboardAccessNotice, DashboardComplianceSection, DashboardFinishedSection, DashboardHeader, DashboardInProgressSection, useDashboardFilters } from "@/features/dashboard/dashboard";

export function Dashboard() {
    const { filters, setFilters } = useDashboardFilters();
    const { hasPermission } = usePermissions();
    const canView = hasPermission(DASHBOARD_PERMISSION);

    return (
        <div className="space-y-6">
            <DashboardHeader
                weeklyPlanId={filters.weeklyPlanId}
                canView={canView}
                onChange={weeklyPlanId => setFilters({ weeklyPlanId })}
            />

            {!canView && <DashboardAccessNotice />}

            {canView && (
                <>
                    <DashboardInProgressSection />
                    <DashboardComplianceSection weeklyPlanId={filters.weeklyPlanId} />
                    <DashboardFinishedSection weeklyPlanId={filters.weeklyPlanId} />
                </>
            )}
        </div>
    );
}
