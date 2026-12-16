import type { LineField } from "@/features/line-fields/line-fields";
import { hasProductField, RECIPIENT_FIELD_KEY, useCaptureRecipients, useTrimmedRawMaterials, type ProductCaptureCatalogs } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export function useProductCaptureCatalogs(enabled: boolean, fields: LineField[]): ProductCaptureCatalogs {
    const rawMaterials = useTrimmedRawMaterials(enabled);
    const recipients = useCaptureRecipients(enabled && hasProductField(fields, RECIPIENT_FIELD_KEY));

    return { rawMaterials, recipients };
}
