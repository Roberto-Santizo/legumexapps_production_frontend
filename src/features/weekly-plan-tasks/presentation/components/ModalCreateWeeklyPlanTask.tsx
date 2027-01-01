import { Modal, useNotification } from "@/features/shared/shared";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { OutOfPlanTaskNotice, WeeklyPlanTaskFormComponent, weeklyPlanTaskProvider, type WeeklyPlanTaskCreateForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    modal: boolean;
    closeModal: () => void;
    refetch: () => void;
}

export function ModalCreateWeeklyPlanTask({ modal, closeModal, refetch }: Props) {
    const notification = useNotification();
    const { id } = useParams();

    const {
        handleSubmit,
        register,
        control,
        reset,
        formState: { errors }
    } = useForm<WeeklyPlanTaskCreateForm>();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: WeeklyPlanTaskCreateForm) => weeklyPlanTaskProvider.createWeeklyPlanTask(payload),
        onSuccess: (message) => {
            notification.success(message);
            reset();
            closeModal();
            refetch();
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const onSubmit = (payload: WeeklyPlanTaskCreateForm) => {
        payload.weekly_plan_id = +id!;
        mutate(payload);
    }

    const onClose = () => {
        reset();
        closeModal();
    }

    return (
        <Modal modal={modal} closeModal={onClose} title="Crear Tarea de Plan Semanal">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
                <OutOfPlanTaskNotice />
                <div className="flex flex-col gap-6 p-4 sm:p-6">
                    <WeeklyPlanTaskFormComponent register={register} errors={errors} control={control} />
                    <button type="submit" disabled={isPending} className="inline-flex h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-brand/40">
                        {isPending ? "Creando…" : "Crear tarea"}
                    </button>
                </div>
            </form>
        </Modal>
    )
}
