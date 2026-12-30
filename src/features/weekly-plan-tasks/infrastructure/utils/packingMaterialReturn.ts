import { emptyPackingMaterialReturnForm, type PackingMaterialReturnForm, type WeeklyPlanTask, type PackingMaterialReturnItem, type PackingMaterialReturnItemForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export const toPackingMaterialReturnItemForms = (items: PackingMaterialReturnItem[]): PackingMaterialReturnItemForm[] =>
    items.map(({ quantity, lote, destination, packing_material_id }) => ({
        quantity,
        lote,
        destination,
        packing_material_id
    }));

export const toPackingMaterialReturnForm = (items: PackingMaterialReturnItem[]): PackingMaterialReturnForm => ({
    ...emptyPackingMaterialReturnForm,
    items: toPackingMaterialReturnItemForms(items)
});

export const getPackingMaterialReturnFormKey = (taskId: string, items: PackingMaterialReturnItem[]): string =>
    JSON.stringify([taskId, items]);

export const getReturnableItems = (items: PackingMaterialReturnItemForm[]): PackingMaterialReturnItemForm[] =>
    items.filter(item => Number(item.quantity) > 0);

export const hasReturnableItems = (items: PackingMaterialReturnItemForm[]): boolean =>
    getReturnableItems(items).length > 0;

export const splitReturnErrorMessage = (message: string): string[] =>
    message.split(/\r?\n/).map(line => line.trim()).filter(Boolean);

export const buildPackingMaterialReturnFormData = (payload: PackingMaterialReturnForm): FormData => {
    const formData = new FormData();

    formData.append('reference', payload.reference);
    formData.append('responsable', payload.responsable);

    if (payload.observations) {
        formData.append('observations', payload.observations);
    }

    getReturnableItems(payload.items).forEach((item, index) => {
        formData.append(`items[${index}][quantity]`, String(item.quantity));
        formData.append(`items[${index}][lote]`, item.lote);
        formData.append(`items[${index}][packing_material_id]`, String(item.packing_material_id));

        if (item.destination) {
            formData.append(`items[${index}][destination]`, item.destination);
        }
    });

    if (payload.responsable_signature) {
        formData.append('responsable_signature', payload.responsable_signature);
    }

    if (payload.user_signature) {
        formData.append('user_signature', payload.user_signature);
    }

    return formData;
}

export const PACKING_MATERIAL_RETURN_QUERY_KEY = 'getPackingMaterialReturnItemsByTaskId';

export const getMissingBoxes = (task: Pick<WeeklyPlanTask, 'boxes' | 'produced_boxes'>): number =>
    Math.max(task.boxes - (task.produced_boxes ?? 0), 0);

export const canRequestPackingMaterialReturn = (task: Pick<WeeklyPlanTask, 'status' | 'boxes' | 'produced_boxes'>): boolean =>
    task.status === 5 && getMissingBoxes(task) > 0;

export const getReturnRatio = (quantity: number, delivered: number): number =>
    delivered > 0 ? Math.min(Math.max(quantity / delivered, 0), 1) : 0;
