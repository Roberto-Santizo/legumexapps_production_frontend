import { getQueryParam, handleDeleteQueryParam, Modal, queryParamExists } from "@/features/shared/shared";
import type { LineCaptureFormValues } from "@/features/line-fields/line-fields";
import { PerformanceRecordTaskNotice, PerformanceRecordTaskSummary, toRecordValues, weeklyPlanTaskQueryKey, type PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { useDeleteGrnRecord, useGrnRecords, useSaveGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import { getProductCaptureBlocker, PRODUCT_CAPTURE_STEP_TITLES, ProductCaptureStepContent, ProductCaptureStepper, toProductGrnContext, useCreateWeeklyPlanTaskProductRecord, useProductCaptureCatalogs, useProductCaptureFields, useProductCaptureWizard, validateProductRecordRules } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import { weeklyPlanTaskProvider } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export function ModalCreateWeeklyPlanTaskProductRecord() {
    const location = useLocation();
    const navigate = useNavigate();
    const taskId = getQueryParam(location, 'taskProducts') ?? '';
    const show = queryParamExists(location, 'taskProducts');
    const [formErrors, setFormErrors] = useState<PerformanceRecordFormErrors | null>(null);

    const { data: task, isLoading, error } = useQuery({
        queryKey: weeklyPlanTaskQueryKey(taskId),
        queryFn: () => weeklyPlanTaskProvider.getWeeklyPlanTaskById(taskId),
        enabled: show,
        retry: false
    });

    const capture = useProductCaptureFields(task?.line_code ?? '', show);
    const grn = useGrnRecords(taskId, show);
    const catalogs = useProductCaptureCatalogs(show, capture.inputFields);
    const wizard = useProductCaptureWizard(grn.grnRecords);

    const closeModal = () => {
        setFormErrors(null);
        wizard.reset();
        handleDeleteQueryParam(location, navigate, 'taskProducts');
    };

    const withClearedErrors = <T extends unknown[]>(action: (...args: T) => void) => (...args: T) => {
        setFormErrors(null);
        action(...args);
    };

    const { saveGrnRecord, isSavingGrn } = useSaveGrnRecord({
        weeklyPlanTaskId: taskId,
        editingGrn: wizard.editingGrn,
        onCreated: withClearedErrors(wizard.selectGrn),
        onUpdated: withClearedErrors(wizard.backToGrns),
        onFormErrors: setFormErrors
    });

    const { handleDeleteGrnRecord, deletingGrnId } = useDeleteGrnRecord(taskId);

    const { createRecord, isCreating } = useCreateWeeklyPlanTaskProductRecord({
        weeklyPlanTaskId: taskId,
        grnRecordId: wizard.selectedGrn?.id ?? null,
        onSuccess: closeModal,
        onFormErrors: setFormErrors
    });

    const loading = isLoading || capture.isLoading || grn.isLoading;
    const loadError = error ?? capture.error ?? grn.error;

    const blocker = task ? getProductCaptureBlocker({
        status: task.status,
        lineName: task.line_name,
        isCaptureLine: capture.isCaptureLine,
        inputFieldsCount: capture.inputFields.length,
        hasRawMaterialField: capture.hasRawMaterialField
    }, 'register') : null;

    const onSubmitProduct = (formValues: LineCaptureFormValues) => {
        if (!wizard.selectedGrn) return;

        const values = toRecordValues(capture.inputFields, formValues);
        const ruleErrors = validateProductRecordRules(values, {
            recipients: catalogs.recipients.items,
            grn: toProductGrnContext(wizard.selectedGrn),
            hasNetWeightField: capture.hasNetWeightField
        });

        setFormErrors(ruleErrors);
        if (!ruleErrors) createRecord(values);
    };

    return (
        <Modal modal={show} closeModal={closeModal} title={PRODUCT_CAPTURE_STEP_TITLES[wizard.step]} width="sm:max-w-2xl">
            {loading && (
                <div className="h-40 animate-pulse rounded-xl bg-canvas motion-reduce:animate-none" />
            )}

            {!loading && loadError && (
                <PerformanceRecordTaskNotice title="No se pudo cargar la captura" message={loadError.message} />
            )}

            {!loading && !loadError && task && blocker && (
                <PerformanceRecordTaskNotice title={blocker.title} message={blocker.message} />
            )}

            {!loading && !loadError && task && !blocker && (
                <div className="space-y-5">
                    <ProductCaptureStepper step={wizard.step} />

                    {wizard.step === 'grn' && (
                        <PerformanceRecordTaskSummary task={task} progressLabel="Libras recortadas" />
                    )}

                    <ProductCaptureStepContent
                        step={wizard.step}
                        grnRecords={grn.grnRecords}
                        selectedGrn={wizard.selectedGrn}
                        editingGrn={wizard.editingGrn}
                        deletingGrnId={deletingGrnId}
                        inputFields={capture.inputFields}
                        hasNetWeightField={capture.hasNetWeightField}
                        catalogs={catalogs}
                        formErrors={formErrors}
                        isSavingGrn={isSavingGrn}
                        isCreatingProduct={isCreating}
                        onSelectGrn={withClearedErrors(wizard.selectGrn)}
                        onStartNewGrn={withClearedErrors(wizard.startNewGrn)}
                        onEditGrn={withClearedErrors(wizard.startEditGrn)}
                        onDeleteGrn={handleDeleteGrnRecord}
                        onBackToGrns={withClearedErrors(wizard.backToGrns)}
                        onSubmitGrn={saveGrnRecord}
                        onSubmitProduct={onSubmitProduct}
                    />
                </div>
            )}
        </Modal>
    )
}
