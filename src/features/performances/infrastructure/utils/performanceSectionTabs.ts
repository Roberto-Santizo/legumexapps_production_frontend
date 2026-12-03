import type { AccessRule } from "@/features/shared/shared";

export const performanceSectionTabs = [
    { id: 'activities', label: 'Actividades', permission: 'performances.view' },
    { id: 'positions', label: 'Posiciones', permission: 'positions.view' },
] as const;

export type PerformanceSectionTabItem = typeof performanceSectionTabs[number];

export type PerformanceSectionTab = PerformanceSectionTabItem['id'];

export const PERFORMANCE_SECTION_TAB_PARAM = 'tab';

export const getAvailablePerformanceSectionTabs = (canAccessRule: (rule: AccessRule) => boolean): PerformanceSectionTabItem[] =>
    performanceSectionTabs.filter(item => canAccessRule(item));

export const hasPerformanceSectionTab = (tabs: readonly PerformanceSectionTabItem[], id: PerformanceSectionTab): boolean =>
    tabs.some(item => item.id === id);

export const getPerformanceSectionTab = (searchParams: URLSearchParams, tabs: readonly PerformanceSectionTabItem[]): PerformanceSectionTab | undefined => {
    const value = searchParams.get(PERFORMANCE_SECTION_TAB_PARAM);
    return tabs.find(item => item.id === value)?.id ?? tabs[0]?.id;
}
