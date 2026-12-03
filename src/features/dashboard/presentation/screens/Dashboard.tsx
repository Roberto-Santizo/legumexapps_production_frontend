import { usePermissions } from "@/features/shared/shared";
import { DASHBOARD_PERMISSION, DashboardAccessNotice, DashboardClientsSection, DashboardHeader, DashboardLinesSection, DashboardOpenTimeoutsSection, DashboardSummarySection, DashboardTimeoutsSection, DashboardTrendSection, getDashboardRangeError, useDashboardFilters } from "@/features/dashboard/dashboard";

export function Dashboard() {
    const { filters, setFilters } = useDashboardFilters();
    const { hasPermission } = usePermissions();
    const canView = hasPermission(DASHBOARD_PERMISSION);
    const rangeIsValid = getDashboardRangeError(filters) === null;

    return (
        <div className="space-y-6">
            <DashboardHeader range={filters} onChange={setFilters} />

            {!canView && <DashboardAccessNotice />}

            {canView && rangeIsValid && (
                <>
                    <DashboardSummarySection range={filters} />

                    <div className="grid gap-6 xl:grid-cols-3">
                        <DashboardTrendSection range={filters} className="xl:col-span-2" />
                        <DashboardOpenTimeoutsSection range={filters} />
                    </div>

                    <DashboardLinesSection range={filters} />

                    <div className="grid gap-6 2xl:grid-cols-2">
                        <DashboardTimeoutsSection range={filters} />
                        <DashboardClientsSection range={filters} />
                    </div>
                </>
            )}
        </div>
    );
}
