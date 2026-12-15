import type { LineCaptureFormValues, LineField } from "@/features/line-fields/line-fields";
import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { defaultGrnRecordForm, GrnRecordEditStep, GrnRecordFormComponent, GrnRecordPicker, GrnRecordSummary, type GrnRecordForm, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import { ProductRecordStep, type ProductCaptureCatalogs, type ProductCaptureStep } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    step: ProductCaptureStep;
    grnRecords: WeeklyPlanTaskGrnRecord[];
    selectedGrn: WeeklyPlanTaskGrnRecord | null;
    editingGrn: WeeklyPlanTaskGrnRecord | null;
    deletingGrnId: number | null;
    inputFields: LineField[];
    hasNetWeightField: boolean;
    catalogs: ProductCaptureCatalogs;
    formErrors: PerformanceRecordFormErrors | null;
    isSavingGrn: boolean;
    isCreatingProduct: boolean;
    onSelectGrn: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onStartNewGrn: () => void;
    onEditGrn: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onDeleteGrn: (grnRecord: WeeklyPlanTaskGrnRecord) => void;
    onBackToGrns: () => void;
    onSubmitGrn: (form: GrnRecordForm) => void;
    onSubmitProduct: (values: LineCaptureFormValues) => void;
}

export function ProductCaptureStepContent(props: Props) {
    const { step, grnRecords, selectedGrn, editingGrn, formErrors } = props;

    if (step === 'new-grn') return (
        <GrnRecordFormComponent
            defaultValues={defaultGrnRecordForm()}
            submitLabel="Registrar GRN y continuar"
            formErrors={formErrors}
            isPending={props.isSavingGrn}
            onSubmit={props.onSubmitGrn}
            onCancel={props.onBackToGrns}
        />
    );

    if (step === 'edit-grn' && editingGrn) return (
        <GrnRecordEditStep
            key={editingGrn.id}
            grnRecord={editingGrn}
            formErrors={formErrors}
            isPending={props.isSavingGrn}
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
                hasNetWeightField={props.hasNetWeightField}
                catalogs={props.catalogs}
                formErrors={formErrors}
                isPending={props.isCreatingProduct}
                onSubmit={props.onSubmitProduct}
            />
        </div>
    );

    return (
        <GrnRecordPicker
            grnRecords={grnRecords}
            deletingGrnId={props.deletingGrnId}
            onSelect={props.onSelectGrn}
            onCreate={props.onStartNewGrn}
            onEdit={props.onEditGrn}
            onDelete={props.onDeleteGrn}
        />
    );
}
