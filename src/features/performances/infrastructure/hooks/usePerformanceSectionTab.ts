import { getAvailablePerformanceSectionTabs, getPerformanceSectionTab, PERFORMANCE_SECTION_TAB_PARAM, type PerformanceSectionTab } from "@/features/performances/performances";
import { usePermissions } from "@/features/shared/shared";
import { useSearchParams } from "react-router-dom";

export function usePerformanceSectionTab() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { canAccess } = usePermissions();
    const tabs = getAvailablePerformanceSectionTabs(canAccess);

    const changeTab = (next: PerformanceSectionTab) => setSearchParams(params => {
        params.set(PERFORMANCE_SECTION_TAB_PARAM, next);
        return params;
    }, { replace: true });

    return { tabs, tab: getPerformanceSectionTab(searchParams, tabs), changeTab };
}
