import type { Control } from "react-hook-form";
import type { LineCaptureFormValues, LineField } from "@/features/line-fields/line-fields";
import type { Recipient } from "@/features/recipients/recipients";
import { ProductCatalogSelectControl, RECIPIENTS_PERMISSION, toRecipientOptions, type ProductCaptureCatalog } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    field: LineField;
    control: Control<LineCaptureFormValues>;
    catalog: ProductCaptureCatalog<Recipient>;
}

export function RecipientFieldControl({ field, control, catalog }: Props) {
    return (
        <ProductCatalogSelectControl
            field={field}
            control={control}
            options={toRecipientOptions(catalog.items)}
            catalog={catalog}
            permission={RECIPIENTS_PERMISSION}
            required={field.is_required}
            requiredMessage="El campo es obligatorio"
            placeholder="Sin recipiente"
            loadingLabel="Cargando recipientes…"
            emptyMessage="No hay recipientes registrados en el catálogo."
        />
    )
}
