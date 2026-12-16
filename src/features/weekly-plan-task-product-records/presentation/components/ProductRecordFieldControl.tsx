import type { Control } from "react-hook-form";
import { LineCaptureFieldControl, type LineCaptureFormValues, type LineField } from "@/features/line-fields/line-fields";
import { RAW_MATERIAL_FIELD_KEY, RawMaterialFieldControl, RECIPIENT_FIELD_KEY, RecipientFieldControl, type ProductCaptureCatalogs } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    field: LineField;
    control: Control<LineCaptureFormValues>;
    catalogs: ProductCaptureCatalogs;
}

export function ProductRecordFieldControl({ field, control, catalogs }: Props) {
    if (field.key === RAW_MATERIAL_FIELD_KEY) return <RawMaterialFieldControl field={field} control={control} catalog={catalogs.rawMaterials} />;

    if (field.key === RECIPIENT_FIELD_KEY) return <RecipientFieldControl field={field} control={control} catalog={catalogs.recipients} />;

    return <LineCaptureFieldControl field={field} control={control} />;
}
