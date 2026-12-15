import type { LineCaptureFormValues, LineField } from "@/features/line-fields/line-fields";
import type { RawMaterialItem } from "@/features/raw-materials/raw-materials";
import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { GrnRecordFormComponent, GrnRecordPicker, GrnRecordSummary, type GrnRecordForm, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import { ProductRecordStep, type ProductCaptureStep } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    step: ProductCaptureStep;
    grnRecords: WeeklyPlanTaskGrnRecord[];
    selectedGrn: WeeklyPlanTaskGrnRecord | null;
    inputFields: LineField[];
    calculatedFields: LineField[];
    rawMaterials: RawMaterialItem[];
    isLoadingRawMaterials: boolean;
    canViewRawMaterials: boolean;
    formErrors: PerformanceRecordFormErrors | null;
    isCreatingGrn: boolean;
    isCreatingProduct: boolean;
    onSelectGrn: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onStartNewGrn: () => void;
    onBackToGrns: () => void;
    onSubmitGrn: (form: GrnRecordForm) => void;
    onSubmitProduct: (values: LineCaptureFormValues) => void;
}

export function ProductCaptureStepContent(props: Props) {
    const { step, grnRecords, selectedGrn, formErrors } = props;

    if (step === 'new-grn') return (
        <GrnRecordFormComponent
            formErrors={formErrors}
            isPending={props.isCreatingGrn}
            onSubmit={props.onSubmitGrn}
            onCancel={props.onBackToGrns}
        />
    );

    if (step === 'product' && selectedGrn) return (
        <div className="space-y-5">
            <GrnRecordSummary grnRecord={selectedGrn} onChange={props.onBackToGrns} />

            <ProductRecordStep
                grnRecord={selectedGrn}
                inputFields={props.inputFields}
                calculatedFields={props.calculatedFields}
                rawMaterials={props.rawMaterials}
                isLoadingRawMaterials={props.isLoadingRawMaterials}
                canViewRawMaterials={props.canViewRawMaterials}
                formErrors={formErrors}
                isPending={props.isCreatingProduct}
                onSubmit={props.onSubmitProduct}
            />
        </div>
    );

    return <GrnRecordPicker grnRecords={grnRecords} onSelect={props.onSelectGrn} onCreate={props.onStartNewGrn} />;
}
