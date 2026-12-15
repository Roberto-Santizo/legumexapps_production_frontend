import { lineFieldsSignature, type LineCaptureFormValues, type LineField } from "@/features/line-fields/line-fields";
import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import type { WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import { defaultProductRecordFormValues, ProductRecordCaptureForm, toProductGrnContext, type ProductCaptureCatalogs } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
    inputFields: LineField[];
    hasNetWeightField: boolean;
    catalogs: ProductCaptureCatalogs;
    formErrors: PerformanceRecordFormErrors | null;
    isPending: boolean;
    onSubmit: (values: LineCaptureFormValues) => void;
}

export function ProductRecordStep({ grnRecord, inputFields, hasNetWeightField, catalogs, formErrors, isPending, onSubmit }: Props) {
    return (
        <ProductRecordCaptureForm
            key={`${grnRecord.id}-${lineFieldsSignature(inputFields)}`}
            fields={inputFields}
            defaultValues={defaultProductRecordFormValues(inputFields)}
            catalogs={catalogs}
            hasNetWeightField={hasNetWeightField}
            grn={toProductGrnContext(grnRecord)}
            formErrors={formErrors}
            submitLabel="Registrar producto"
            isPending={isPending}
            onSubmit={onSubmit}
        />
    )
}
