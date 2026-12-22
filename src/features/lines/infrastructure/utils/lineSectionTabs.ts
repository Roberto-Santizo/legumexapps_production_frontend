import type { AccessRule } from "@/features/shared/shared";

export const lineSectionTabs = [
    { id: 'fields', label: 'Formulario de captura', permission: 'lines.view' },
    { id: 'activities', label: 'Actividades', permission: 'lines.view' },
    { id: 'positions', label: 'Posiciones', permission: 'positions.view' },
    { id: 'configurations', label: 'Configuraciones', permission: 'performances.view' },
    { id: 'dependencies', label: 'Líneas relacionadas', permission: 'line-dependencies.view' },
] as const;

export type LineSectionTabItem = typeof lineSectionTabs[number];

export type LineSectionTab = LineSectionTabItem['id'];

export const LINE_SECTION_TAB_PARAM = 'tab';

export const lineConfigurationsPath = (lineCode: string): string =>
    `/lineas/${lineCode}?${LINE_SECTION_TAB_PARAM}=configurations`;

export const getAvailableLineSectionTabs = (canAccessRule: (rule: AccessRule) => boolean): LineSectionTabItem[] =>
    lineSectionTabs.filter(item => canAccessRule(item));

export const hasLineSectionTab = (tabs: readonly LineSectionTabItem[], id: LineSectionTab): boolean =>
    tabs.some(item => item.id === id);

export const getLineSectionTab = (searchParams: URLSearchParams, tabs: readonly LineSectionTabItem[]): LineSectionTab | undefined => {
    const value = searchParams.get(LINE_SECTION_TAB_PARAM);
    return tabs.find(item => item.id === value)?.id ?? tabs[0]?.id;
}
