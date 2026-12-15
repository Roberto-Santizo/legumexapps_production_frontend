import type { LineCaptureFormValues, LineField } from "@/features/line-fields/line-fields";
import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { defaultGrnRecordForm, GrnRecordCloseStep, GrnRecordEditStep, GrnRecordFormComponent, GrnRecordPicker, GrnRecordSummary, type GrnClosingForm, type GrnRecordForm, type GrnRecordPermissions, type GrnRecordPickerActions, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import { ProductRecordStep, type ProductCaptureCatalogs, type ProductCaptureStep } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    step: ProductCaptureStep;
    grnRecords: WeeklyPlanTaskGrnRecord[];
    selectedGrn: WeeklyPlanTaskGrnRecord | null;
    editingGrn: WeeklyPlanTaskGrnRecord | null;
    closingGrn: WeeklyPlanTaskGrnRecord | null;
    deletingGrnId: number | null;
    permissions: GrnRecordPermissions;
    inputFields: LineField[];
    hasNetWeightField: boolean;
    catalogs: ProductCaptureCatalogs;
    formErrors: PerformanceRecordFormErrors | null;
    isSavingGrn: boolean;
    isClosingGrn: boolean;
    isCreatingProduct: boolean;
    grnActions: GrnRecordPickerActions;
    onBackToGrns: () => void;
    onSubmitGrn: (form: GrnRecordForm) => void;
    onSubmitCloseGrn: (form: GrnClosingForm) => void;
    onSubmitProduct: (values: LineCaptureFormValues) => void;
}

export function ProductCaptureStepContent(props: Props) {
    const { step, selectedGrn, editingGrn, closingGrn, formErrors } = props;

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

    if (step === 'close-grn' && closingGrn) return (
        <GrnRecordCloseStep
            key={closingGrn.id}
            grnRecord={closingGrn}
            formErrors={formErrors}
            isPending={props.isClosingGrn}
            onSubmit={props.onSubmitCloseGrn}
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
            grnRecords={props.grnRecords}
            deletingGrnId={props.deletingGrnId}
            permissions={props.permissions}
            actions={props.grnActions}
        />
    );
}
