import type { LineCaptureFormValues, LineField } from "@/features/line-fields/line-fields";
import { lineFieldsSignature } from "@/features/line-fields/line-fields";
import { PerformanceRecordCaptureForm, type PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { usedRawMaterialIds, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import type { RawMaterialItem } from "@/features/raw-materials/raw-materials";
import { defaultProductRecordFormValues, ProductRecordEstimate, RAW_MATERIAL_FIELD_KEY, RawMaterialFieldControl, toRawMaterialOptions } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    grnRecord: WeeklyPlanTaskGrnRecord;
    inputFields: LineField[];
    calculatedFields: LineField[];
    rawMaterials: RawMaterialItem[];
    isLoadingRawMaterials: boolean;
    canViewRawMaterials: boolean;
    formErrors: PerformanceRecordFormErrors | null;
    isPending: boolean;
    onSubmit: (values: LineCaptureFormValues) => void;
}

export function ProductRecordStep({ grnRecord, inputFields, calculatedFields, rawMaterials, isLoadingRawMaterials, canViewRawMaterials, formErrors, isPending, onSubmit }: Props) {
    const options = toRawMaterialOptions(rawMaterials, usedRawMaterialIds(grnRecord));

    return (
        <PerformanceRecordCaptureForm
            key={`${grnRecord.id}-${lineFieldsSignature(inputFields)}`}
            fields={inputFields}
            defaultValues={defaultProductRecordFormValues(inputFields)}
            formErrors={formErrors}
            submitLabel="Registrar producto"
            isPending={isPending}
            onSubmit={onSubmit}
            renderField={(field, control) => field.key === RAW_MATERIAL_FIELD_KEY ? (
                <RawMaterialFieldControl
                    field={field}
                    control={control}
                    options={options}
                    isLoading={isLoadingRawMaterials}
                    allowed={canViewRawMaterials}
                />
            ) : undefined}
            renderEstimate={(control) => (
                <ProductRecordEstimate control={control} calculatedFields={calculatedFields} appliedRawLbs={grnRecord.applied_raw_lbs} />
            )}
        />
    )
}
