import type { Option } from "@/features/shared/shared";

export const rawMaterialTrimmedLabel = (isTrimmed: boolean): string => isTrimmed ? 'Recortada' : 'Sin recortar';

export const rawMaterialTrimmedOptions: Option[] = [
    { value: '1', label: 'Recortadas' },
    { value: '0', label: 'Sin recortar' }
];
