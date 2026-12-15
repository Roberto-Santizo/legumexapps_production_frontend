import type { Control } from "react-hook-form";
import type { LineCaptureFormValues, LineField } from "@/features/line-fields/line-fields";
import type { RawMaterialItem } from "@/features/raw-materials/raw-materials";
import { ProductCatalogSelectControl, RAW_MATERIAL_REQUIRED_MESSAGE, RAW_MATERIALS_PERMISSION, toRawMaterialOptions, type ProductCaptureCatalog } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    field: LineField;
    control: Control<LineCaptureFormValues>;
    catalog: ProductCaptureCatalog<RawMaterialItem>;
}

export function RawMaterialFieldControl({ field, control, catalog }: Props) {
    return (
        <ProductCatalogSelectControl
            field={field}
            control={control}
            options={toRawMaterialOptions(catalog.items)}
            catalog={catalog}
            permission={RAW_MATERIALS_PERMISSION}
            required
            requiredMessage={RAW_MATERIAL_REQUIRED_MESSAGE}
            placeholder="Seleccione la materia prima recortada"
            loadingLabel="Cargando materias primas…"
            emptyMessage="No hay materias primas marcadas como recorte en el catálogo."
            wide
        />
    )
}
