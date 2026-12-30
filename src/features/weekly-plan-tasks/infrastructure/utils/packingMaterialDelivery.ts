import { DELIVERY_TRANSACTION_TYPE } from "@/features/packing-material-transactions/packing-material-transactions";
import type { PackingMaterialItemsByTaskDeliveryForm, WeeklyPlanTaskPackingMaterialItem } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export const toPackingMaterialDeliveryForm = (items: WeeklyPlanTaskPackingMaterialItem[]): PackingMaterialItemsByTaskDeliveryForm => ({
    reference: "",
    responsable: "",
    observations: "",
    responsable_signature: null,
    user_signature: null,
    type: DELIVERY_TRANSACTION_TYPE,
    items: items.map(({ quantity, lote, destination, packing_material_id }) => ({
        quantity,
        lote,
        destination,
        packing_material_id
    }))
});

export const getPackingMaterialDeliveryFormKey = (taskId: string, items: WeeklyPlanTaskPackingMaterialItem[]): string =>
    JSON.stringify([taskId, items]);
