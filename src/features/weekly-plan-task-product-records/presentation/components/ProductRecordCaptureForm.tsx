import type { LineCaptureFormValues, LineField } from "@/features/line-fields/line-fields";
import { PerformanceRecordCaptureForm, type PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { ProductRecordEstimate, ProductRecordFieldControl, type ProductCaptureCatalogs, type ProductGrnContext } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    fields: LineField[];
    defaultValues: LineCaptureFormValues;
    catalogs: ProductCaptureCatalogs;
    hasNetWeightField: boolean;
    grn: ProductGrnContext | null;
    formErrors: PerformanceRecordFormErrors | null;
    submitLabel: string;
    isPending: boolean;
    onSubmit: (values: LineCaptureFormValues) => void;
}

export function ProductRecordCaptureForm({ catalogs, hasNetWeightField, grn, ...form }: Props) {
    return (
        <PerformanceRecordCaptureForm
            {...form}
            renderField={(field, control) => <ProductRecordFieldControl field={field} control={control} catalogs={catalogs} />}
            renderEstimate={hasNetWeightField ? (control) => (
                <ProductRecordEstimate control={control} recipients={catalogs.recipients.items} grn={grn} />
            ) : undefined}
        />
    )
}
