import { CustomFilledButton, CustomForm, getQueryParam, handleDeleteQueryParam, InformationField, Modal, queryParamExists } from "@/features/shared/shared";
import { formatDurationHours, TimeoutNotice, toTimeoutUpdateForm, useUpdateWeeklyPlanTaskTimeout, weeklyPlanTaskTimeoutProvider, weeklyPlanTaskTimeoutsQueryKey, WeeklyPlanTaskTimeoutDateFields, WeeklyPlanTaskTimeoutFormComponent, type WeeklyPlanTaskTimeoutUpdateForm } from "@/features/weekly-plan-task-timeouts/weekly-plan-task-timeouts";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

type Props = {
    weeklyPlanTaskId: string;
    datesOnly: boolean;
}

export function ModalUpdateWeeklyPlanTaskTimeout({ weeklyPlanTaskId, datesOnly }: Props) {
    const location = useLocation();
    const navigate = useNavigate();
    const timeoutId = getQueryParam(location, 'editTaskTimeout') ?? '';
    const show = queryParamExists(location, 'editTaskTimeout');

    const closeModal = () => handleDeleteQueryParam(location, navigate, 'editTaskTimeout');

    const { data, isLoading, isError, error } = useQuery({
        queryKey: weeklyPlanTaskTimeoutsQueryKey(weeklyPlanTaskId),
        queryFn: () => weeklyPlanTaskTimeoutProvider.getWeeklyPlanTaskTimeouts(weeklyPlanTaskId),
        enabled: show,
        retry: false
    });

    const timeout = data?.find(item => String(item.id) === timeoutId) ?? null;

    const {
        handleSubmit,
        register,
        setValues,
        clearErrors,
        control,
        formState: { errors }
    } = useForm<WeeklyPlanTaskTimeoutUpdateForm>();

    useEffect(() => {
        if (show && timeout) {
            setValues(toTimeoutUpdateForm(timeout));
            clearErrors();
        }
    }, [show, timeout, setValues, clearErrors]);

    const { updateTimeout, isUpdating } = useUpdateWeeklyPlanTaskTimeout({
        timeout,
        weeklyPlanTaskId,
        datesOnly,
        onSuccess: closeModal
    });

    const onSubmit = (form: WeeklyPlanTaskTimeoutUpdateForm) => updateTimeout(form);

    return (
        <Modal modal={show} closeModal={closeModal} title={datesOnly ? 'Corregir fechas del tiempo muerto' : 'Editar tiempo muerto'} width="sm:max-w-lg">
            {isLoading && (
                <div className="h-40 animate-pulse rounded-xl bg-canvas motion-reduce:animate-none" />
            )}

            {isError && (
                <TimeoutNotice title="No se pudo cargar el tiempo muerto" message={error.message} />
            )}

            {data && !timeout && (
                <TimeoutNotice title="El tiempo muerto no existe" message="Pudo haber sido eliminado por otro usuario." />
            )}

            {timeout && (
                <div className="space-y-5">
                    <dl className="grid grid-cols-2 gap-x-8 gap-y-3 rounded-xl border border-line bg-surface px-5 py-4">
                        {datesOnly && <InformationField label="Tipo" value={timeout.timeout_name} />}
                        <InformationField label="Registró" value={timeout.user_name} />
                        <InformationField label="Duración" value={timeout.duration_hours === null ? 'En curso' : formatDurationHours(timeout.duration_hours)} mono />
                    </dl>

                    <CustomForm onSubmit={handleSubmit(onSubmit)} className="border-none p-0 shadow-none">
                        {!datesOnly && <WeeklyPlanTaskTimeoutFormComponent register={register} errors={errors} control={control} />}

                        <WeeklyPlanTaskTimeoutDateFields register={register} errors={errors} isOpen={timeout.is_open} />

                        <CustomFilledButton type="submit" label="Guardar cambios" disabled={isUpdating} fullWitdh />
                    </CustomForm>
                </div>
            )}
        </Modal>
    )
}
