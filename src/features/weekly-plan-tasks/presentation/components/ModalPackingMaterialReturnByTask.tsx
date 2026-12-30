import { getQueryParam, handleDeleteQueryParam, Modal, queryParamExists } from "@/features/shared/shared";
import { useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { getPackingMaterialReturnFormKey, PACKING_MATERIAL_RETURN_QUERY_KEY, PackingMaterialReturnByTaskForm, PackingMaterialReturnItemsSkeleton, PackingMaterialReturnUnavailable, usePackingMaterialReturnItems } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export function ModalPackingMaterialReturnByTask() {
    const location = useLocation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const taskId = getQueryParam(location, 'returnTaskId');
    const show = queryParamExists(location, 'returnTaskId');
    const date = getQueryParam(location, 'date');

    const { data, isLoading, error } = usePackingMaterialReturnItems(taskId, show);

    const closeModal = () => {
        handleDeleteQueryParam(location, navigate, 'returnTaskId');
    }

    const onReturned = () => {
        queryClient.invalidateQueries({ queryKey: [PACKING_MATERIAL_RETURN_QUERY_KEY, taskId] });
        queryClient.invalidateQueries({ queryKey: ['getWeeklyPlanTasksByDate', date] });
        queryClient.invalidateQueries({ queryKey: ['getPackingMaterialTransactions'] });
        closeModal();
    }

    return (
        <Modal closeModal={closeModal} modal={show} title="Devolución Material de Empaque" width="sm:max-w-4xl">
            {isLoading && <PackingMaterialReturnItemsSkeleton />}

            {error && <PackingMaterialReturnUnavailable message={error.message} />}

            {data && taskId && (
                <PackingMaterialReturnByTaskForm
                    key={getPackingMaterialReturnFormKey(taskId, data)}
                    taskId={taskId}
                    items={data}
                    onReturned={onReturned}
                />
            )}
        </Modal>
    )
}
