import { getQueryParam, handleDeleteQueryParam, Modal, queryParamExists } from "@/features/shared/shared";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getPackingMaterialDeliveryFormKey, PackingMaterialDeliveryForm, weeklyPlanTaskProvider } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export function ModalPackingMaterialItemsByTask() {
    const location = useLocation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const taskId = getQueryParam(location, 'taskId');
    const show = queryParamExists(location, 'taskId');
    const date = getQueryParam(location, 'date')!;

    const { data } = useQuery({
        queryKey: ['getPackingMaterialItemsByTaskId', taskId],
        queryFn: () => weeklyPlanTaskProvider.getPackingMaterialItemsByTaskId(taskId!),
        enabled: !!taskId
    });

    const closeModal = () => {
        handleDeleteQueryParam(location, navigate, 'taskId');
    }

    const onDelivered = () => {
        queryClient.invalidateQueries({ queryKey: ['getPackingMaterialItemsByTaskId', taskId] });
        queryClient.invalidateQueries({ queryKey: ['getWeeklyPlanTasksByDate', date] });
        closeModal();
    }

    if (data && taskId) return (
        <Modal closeModal={closeModal} modal={show} title="Entrega Material de Empaque" width="sm:max-w-4xl">
            <PackingMaterialDeliveryForm
                key={getPackingMaterialDeliveryFormKey(taskId, data)}
                taskId={taskId}
                items={data}
                onDelivered={onDelivered}
            />
        </Modal>
    )
}
