import { getAvailableLineSectionTabs, getLineSectionTab, LINE_SECTION_TAB_PARAM, type LineSectionTab } from "@/features/lines/lines";
import { usePermissions } from "@/features/shared/shared";
import { useSearchParams } from "react-router-dom";

export function useLineSectionTab() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { canAccess } = usePermissions();
    const tabs = getAvailableLineSectionTabs(canAccess);

    const changeTab = (next: LineSectionTab) => setSearchParams(params => {
        params.set(LINE_SECTION_TAB_PARAM, next);
        return params;
    }, { replace: true });

    return { tabs, tab: getLineSectionTab(searchParams, tabs), changeTab };
}
