import { getQueryParam, handleDeleteQueryParam, Modal, queryParamExists, SignatureFormField, TextAreaFormField, TextFormField, useNotification } from "@/features/shared/shared";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { DeliveryStepSection, DeliverySubmitBar, PackingMaterialItemByTaskComponent, weeklyPlanTaskProvider, type PackingMaterialItemsByTaskDeliveryForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { DELIVERY_TRANSACTION_TYPE, packingMaterialTransactionProvider, type PackingMaterialTransactionCreateForm } from "@/features/packing-material-transactions/packing-material-transactions";

const signatures = [
    { name: "responsable_signature", label: "Firma del Responsable", fileName: "responsable_signature.png", requiredMessage: "La firma del responsable es obligatoria" },
    { name: "user_signature", label: "Firma de Bodega", fileName: "user_signature.png", requiredMessage: "La firma de bodega es obligatoria" }
] as const;

const emptyDeliveryForm: PackingMaterialItemsByTaskDeliveryForm = {
    reference: "",
    responsable: "",
    observations: "",
    responsable_signature: null,
    user_signature: null,
    type: DELIVERY_TRANSACTION_TYPE,
    items: []
};

export function ModalPackingMaterialItemsByTask() {
    const location = useLocation();
    const navigate = useNavigate();
    const notification = useNotification();
    const queryClient = useQueryClient();
    const taskId = getQueryParam(location, 'taskId');
    const show = queryParamExists(location, 'taskId');
    const date = getQueryParam(location, 'date')!;

    const { data } = useQuery({
        queryKey: ['getPackingMaterialItemsByTaskId', taskId],
        queryFn: () => weeklyPlanTaskProvider.getPackingMaterialItemsByTaskId(taskId!),
        enabled: !!taskId
    });

    const {
        handleSubmit,
        register,
        control,
        reset,
        formState: { errors }
    } = useForm<PackingMaterialItemsByTaskDeliveryForm>({
        defaultValues: emptyDeliveryForm
    });

    const closeModal = () => {
        handleDeleteQueryParam(location, navigate, 'taskId');
    }

    useEffect(() => {
        if (!show) {
            reset(emptyDeliveryForm);
            return;
        }

        if (data) {
            reset({
                ...emptyDeliveryForm,
                items: data.map(({ quantity, lote, destination, packing_material_id }) => ({
                    quantity,
                    lote,
                    destination,
                    packing_material_id
                }))
            });
        }
    }, [show, data, reset]);

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: PackingMaterialTransactionCreateForm) => packingMaterialTransactionProvider.createPackingMaterialTransaction(payload),
        onSuccess: (message) => {
            notification.success(message);
            queryClient.invalidateQueries({ queryKey: ['getPackingMaterialItemsByTaskId', taskId] });
            queryClient.invalidateQueries({ queryKey: ['getWeeklyPlanTasksByDate', date] });
            closeModal();
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const onSubmit = (form: PackingMaterialItemsByTaskDeliveryForm) => {
        if (!taskId) return;

        mutate({
            ...form,
            weekly_plan_task_id: Number(taskId)
        });
    }

    if (data) return (
        <Modal closeModal={() => closeModal()} modal={show} title="Entrega Material de Empaque" width="sm:max-w-4xl">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
                <DeliveryStepSection step={1} title="Datos de la entrega" hint="Referencia de la requisición y quién recibe el material.">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <TextFormField<PackingMaterialItemsByTaskDeliveryForm>
                            label="Referencia"
                            name="reference"
                            type="text"
                            placeholder="REQ-00123"
                            register={register}
                            validation={{ required: 'El campo es requerido' }}
                            errorMessage={errors.reference?.message}
                        />

                        <TextFormField<PackingMaterialItemsByTaskDeliveryForm>
                            label="Responsable"
                            name="responsable"
                            type="text"
                            placeholder="Nombre de quien recibe"
                            register={register}
                            validation={{ required: 'El campo es requerido' }}
                            errorMessage={errors.responsable?.message}
                        />

                        <div className="sm:col-span-2">
                            <TextAreaFormField<PackingMaterialItemsByTaskDeliveryForm>
                                label="Observaciones (opcional)"
                                name="observations"
                                placeholder="Entrega parcial, material dañado, etc."
                                register={register}
                                validation={{}}
                                errorMessage={errors.observations?.message}
                            />
                        </div>
                    </div>
                </DeliveryStepSection>

                <DeliveryStepSection
                    step={2}
                    title="Materiales a entregar"
                    hint="Revisa cantidad, lote y destino de cada material."
                    aside={
                        <span className="shrink-0 rounded-full bg-canvas px-2.5 py-0.5 font-mono text-[11.5px] tabular-nums text-ink-muted">
                            {data.length} {data.length === 1 ? "material" : "materiales"}
                        </span>
                    }
                >
                    <div className="space-y-3">
                        {data.length === 0 && (
                            <p className="rounded-lg border border-dashed border-line bg-surface py-6 text-center text-[13px] text-ink-muted">
                                La tarea no tiene materiales de empaque asignados
                            </p>
                        )}

                        {data.map((item, index) => (
                            <PackingMaterialItemByTaskComponent
                                key={item.packing_material_id}
                                item={item}
                                index={index}
                                register={register}
                                errors={errors}
                            />
                        ))}
                    </div>
                </DeliveryStepSection>

                <DeliveryStepSection step={3} title="Firmas" hint="Bodega y responsable firman para confirmar la entrega.">
                    <div className="grid gap-4 sm:grid-cols-2">
                        {signatures.map(signature => (
                            <SignatureFormField<PackingMaterialItemsByTaskDeliveryForm>
                                key={signature.name}
                                name={signature.name}
                                label={signature.label}
                                fileName={signature.fileName}
                                control={control}
                                disabled={isPending}
                                validation={{ required: signature.requiredMessage }}
                            />
                        ))}
                    </div>
                </DeliveryStepSection>

                <DeliverySubmitBar isPending={isPending} disabled={isPending || data.length === 0} />
            </form>
        </Modal>
    )
}
