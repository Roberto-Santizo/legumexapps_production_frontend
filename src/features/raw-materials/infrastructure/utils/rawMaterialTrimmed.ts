import type { Option } from "@/features/shared/shared";

export const rawMaterialTrimmedLabel = (isTrimmed: boolean): string => isTrimmed ? 'Recorte' : 'No recorte';

export const rawMaterialTrimmedOptions: Option[] = [
    { value: '1', label: 'Recorte' },
    { value: '0', label: 'No Recorte' }
];
