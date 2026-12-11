import type { FilterField } from "@/features/shared/shared";
import type { RawMaterialFilters } from "./rawMaterialFilterSchema";
import { rawMaterialTrimmedOptions } from "../utils/rawMaterialTrimmed";

export const rawMaterialFilterFields: FilterField<RawMaterialFilters>[] = [
    { name: 'code', label: 'Código', type: 'text', placeholder: 'Código de la materia prima' },
    { name: 'product_name', label: 'Producto', type: 'text', placeholder: 'Nombre del producto' },
    { name: 'is_trimmed', label: 'Recortada', type: 'select', options: rawMaterialTrimmedOptions }
];
