import type { Option } from "@/features/shared/shared";
import { defaultPerformanceFilters, performanceProvider, type Performance } from "@/features/performances/performances";

const PERFORMANCE_SEARCH_LIMIT = '20';

export const peformancesOptions = (performances: Performance[]): Option[] => {
    const options: Option[] = performances.map((performance) => {
        return {
            value: performance.id,
            label: `${performance.sku} - ${performance.line} - ${performance.product}`
        }
    })

    return options;
}

export const searchPerformanceOptions = async (sku: string): Promise<Option[]> => {
    const { data } = await performanceProvider.getPerformances(PERFORMANCE_SEARCH_LIMIT, '1', { ...defaultPerformanceFilters, sku });

    return peformancesOptions(data);
}

export * from './performanceCoverage';
export * from './performanceQueries';
export * from './performanceLabels';
export * from './performanceMappers';
export * from './performanceNavigation';
export * from './performanceSectionTabs';
