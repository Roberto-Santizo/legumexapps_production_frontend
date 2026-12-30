import { SignatureFormField, TextAreaFormField, TextFormField, useNotification } from "@/features/shared/shared";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { DeliveryStepSection, DeliverySubmitBar, PackingMaterialItemByTaskComponent, toPackingMaterialDeliveryForm, type PackingMaterialItemsByTaskDeliveryForm, type WeeklyPlanTaskPackingMaterialItem } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { packingMaterialTransactionProvider, type PackingMaterialTransactionCreateForm } from "@/features/packing-material-transactions/packing-material-transactions";

type Props = {
    taskId: string;
    items: WeeklyPlanTaskPackingMaterialItem[];
    onDelivered: () => void;
}

const signatures = [
    { name: "responsable_signature", label: "Firma del Responsable", fileName: "responsable_signature.png", requiredMessage: "La firma del responsable es obligatoria" },
    { name: "user_signature", label: "Firma de Bodega", fileName: "user_signature.png", requiredMessage: "La firma de bodega es obligatoria" }
] as const;

export function PackingMaterialDeliveryForm({ taskId, items, onDelivered }: Props) {
    const notification = useNotification();

    const {
        handleSubmit,
        register,
        control,
        formState: { errors }
    } = useForm<PackingMaterialItemsByTaskDeliveryForm>({
        defaultValues: toPackingMaterialDeliveryForm(items)
    });

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: PackingMaterialTransactionCreateForm) => packingMaterialTransactionProvider.createPackingMaterialTransaction(payload),
        onSuccess: (message) => {
            notification.success(message);
            onDelivered();
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const onSubmit = (form: PackingMaterialItemsByTaskDeliveryForm) => {
        mutate({
            ...form,
            weekly_plan_task_id: Number(taskId)
        });
    }

    return (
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
                        {items.length} {items.length === 1 ? "material" : "materiales"}
                    </span>
                }
            >
                <div className="space-y-3">
                    {items.length === 0 && (
                        <p className="rounded-lg border border-dashed border-line bg-surface py-6 text-center text-[13px] text-ink-muted">
                            La tarea no tiene materiales de empaque asignados
                        </p>
                    )}

                    {items.map((item, index) => (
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

            <DeliverySubmitBar isPending={isPending} disabled={isPending || items.length === 0} />
        </form>
    )
}
