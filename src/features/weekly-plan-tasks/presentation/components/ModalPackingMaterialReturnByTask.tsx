import { getQueryParam, handleDeleteQueryParam, Modal, queryParamExists, useNotification } from "@/features/shared/shared";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, useWatch } from "react-hook-form";
import { useEffect, useState } from "react";
import { DeliverySubmitBar, emptyPackingMaterialReturnForm, getReturnableItems, PACKING_MATERIAL_RETURN_QUERY_KEY, PackingMaterialReturnDetailsSection, PackingMaterialReturnErrorList, PackingMaterialReturnItemsSection, PackingMaterialReturnItemsSkeleton, PackingMaterialReturnSignaturesSection, PackingMaterialReturnUnavailable, splitReturnErrorMessage, toPackingMaterialReturnItemForms, usePackingMaterialReturnItems, weeklyPlanTaskProvider, type PackingMaterialReturnForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export function ModalPackingMaterialReturnByTask() {
    const location = useLocation();
    const navigate = useNavigate();
    const notification = useNotification();
    const queryClient = useQueryClient();
    const taskId = getQueryParam(location, 'returnTaskId');
    const show = queryParamExists(location, 'returnTaskId');
    const date = getQueryParam(location, 'date');
    const [submitErrors, setSubmitErrors] = useState<string[]>([]);

    const { data, isLoading, error } = usePackingMaterialReturnItems(taskId, show);

    const {
        handleSubmit,
        register,
        control,
        reset,
        formState: { errors }
    } = useForm<PackingMaterialReturnForm>({
        defaultValues: emptyPackingMaterialReturnForm
    });

    const items = useWatch({ control, name: 'items' }) ?? [];
    const returnableCount = getReturnableItems(items).length;

    const closeModal = () => {
        setSubmitErrors([]);
        handleDeleteQueryParam(location, navigate, 'returnTaskId');
    }

    useEffect(() => {
        if (!show) {
            reset(emptyPackingMaterialReturnForm);
            return;
        }

        if (data) {
            reset({ ...emptyPackingMaterialReturnForm, items: toPackingMaterialReturnItemForms(data) });
        }
    }, [show, data, reset]);

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: PackingMaterialReturnForm) => weeklyPlanTaskProvider.createPackingMaterialReturn(taskId!, payload),
        onMutate: () => setSubmitErrors([]),
        onSuccess: (message) => {
            notification.success(message);
            queryClient.invalidateQueries({ queryKey: [PACKING_MATERIAL_RETURN_QUERY_KEY, taskId] });
            queryClient.invalidateQueries({ queryKey: ['getWeeklyPlanTasksByDate', date] });
            queryClient.invalidateQueries({ queryKey: ['getPackingMaterialTransactions'] });
            closeModal();
        },
        onError: (err) => {
            setSubmitErrors(splitReturnErrorMessage(err.message));
            notification.error('No se pudo registrar la devolución');
        }
    });

    const onSubmit = (form: PackingMaterialReturnForm) => {
        if (!taskId || returnableCount === 0) return;
        mutate(form);
    }

    return (
        <Modal closeModal={closeModal} modal={show} title="Devolución Material de Empaque" width="sm:max-w-4xl">
            {isLoading && <PackingMaterialReturnItemsSkeleton />}

            {error && <PackingMaterialReturnUnavailable message={error.message} />}

            {data && (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
                    <PackingMaterialReturnDetailsSection register={register} errors={errors} />

                    <PackingMaterialReturnItemsSection
                        items={data}
                        values={items}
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
            )}
        </Modal>
    )
}
