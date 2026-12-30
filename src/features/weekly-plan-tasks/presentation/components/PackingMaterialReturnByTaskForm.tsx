import { useNotification } from "@/features/shared/shared";
import { useMutation } from "@tanstack/react-query";
import { useForm, useWatch } from "react-hook-form";
import { useState } from "react";
import { DeliverySubmitBar, getReturnableItems, PackingMaterialReturnDetailsSection, PackingMaterialReturnErrorList, PackingMaterialReturnItemsSection, PackingMaterialReturnSignaturesSection, splitReturnErrorMessage, toPackingMaterialReturnForm, weeklyPlanTaskProvider, type PackingMaterialReturnForm, type PackingMaterialReturnItem } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    taskId: string;
    items: PackingMaterialReturnItem[];
    onReturned: () => void;
}

export function PackingMaterialReturnByTaskForm({ taskId, items, onReturned }: Props) {
    const notification = useNotification();
    const [submitErrors, setSubmitErrors] = useState<string[]>([]);

    const {
        handleSubmit,
        register,
        control,
        formState: { errors }
    } = useForm<PackingMaterialReturnForm>({
        defaultValues: toPackingMaterialReturnForm(items)
    });

    const values = useWatch({ control, name: 'items' }) ?? [];
    const returnableCount = getReturnableItems(values).length;

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: PackingMaterialReturnForm) => weeklyPlanTaskProvider.createPackingMaterialReturn(taskId, payload),
        onMutate: () => setSubmitErrors([]),
        onSuccess: (message) => {
            notification.success(message);
            onReturned();
        },
        onError: (err) => {
            setSubmitErrors(splitReturnErrorMessage(err.message));
            notification.error('No se pudo registrar la devolución');
        }
    });

    const onSubmit = (form: PackingMaterialReturnForm) => {
        if (returnableCount === 0) return;
        mutate(form);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
            <PackingMaterialReturnDetailsSection register={register} errors={errors} />

            <PackingMaterialReturnItemsSection
                items={items}
                values={values}
                returnableCount={returnableCount}
                register={register}
                errors={errors}
                disabled={isPending}
            />

            <PackingMaterialReturnSignaturesSection control={control} disabled={isPending} />

            <PackingMaterialReturnErrorList errors={submitErrors} />

            <DeliverySubmitBar
                isPending={isPending}
                disabled={isPending || returnableCount === 0}
                label="Registrar devolución"
                hint={returnableCount === 0 ? "Ingresa al menos una cantidad mayor a 0." : "Solo se registra una devolución por tarea."}
            />
        </form>
    )
}
