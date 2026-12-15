import type { RawMaterialItem } from "@/features/raw-materials/raw-materials";

export type RawMaterialOption = {
    id: number;
    label: string;
    disabled: boolean;
}

export const toRawMaterialOptions = (rawMaterials: RawMaterialItem[], excludedIds: number[], currentId?: number): RawMaterialOption[] =>
    [...rawMaterials]
        .sort((a, b) => a.product_name.localeCompare(b.product_name))
        .map(item => ({
            id: item.id,
            label: `${item.product_name} · ${item.code}`,
            disabled: item.id !== currentId && excludedIds.includes(item.id)
        }));
