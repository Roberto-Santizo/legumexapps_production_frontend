import type { Option } from "@/features/shared/shared";

export const rawMaterialTrimmedLabel = (isTrimmed: boolean): string => isTrimmed ? 'Con recorte' : 'Sin recorte';

export const rawMaterialTrimmedOptions: Option[] = [
    { value: '1', label: 'Con recorte' },
    { value: '0', label: 'Sin recorte' }
];
