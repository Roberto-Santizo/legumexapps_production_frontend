import type { Option } from "@/features/shared/shared";
import { defaultLineFilters, linesRepositoryProvider, type Line } from "@/features/lines/lines";

const LINE_SEARCH_LIMIT = '20';

export const linesOptions = (skus: Line[]): Option[] => {
    const options: Option[] = skus.map((line) => {
        return {
            value: line.id,
            label: line.name
        }
    })

    return options;
}

export const searchLineOptions = async (name: string): Promise<Option[]> => {
    const { data } = await linesRepositoryProvider.getLines(LINE_SEARCH_LIMIT, '1', undefined, { ...defaultLineFilters, name });

    return linesOptions(data);
}

export const searchLineNameOptions = async (name: string): Promise<Option[]> => {
    const { data } = await linesRepositoryProvider.getLines(LINE_SEARCH_LIMIT, '1', undefined, { ...defaultLineFilters, name });

    return data.map((line) => ({ value: line.name, label: line.name }));
}

export * from './copyLineConfiguration';
export * from './lineSectionTabs';
export * from './lineQueries';
export * from './lineShift';
export * from './lineWildcard';
export * from './lineSupervisor';
