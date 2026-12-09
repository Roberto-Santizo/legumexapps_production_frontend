import type { PackingMaterialReturnForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export const packingMaterialReturnSignatures = [
    { name: "responsable_signature", label: "Firma de quien devuelve", fileName: "responsable_signature.png", requiredMessage: "La firma de quien devuelve es obligatoria" },
    { name: "user_signature", label: "Firma de Bodega", fileName: "user_signature.png", requiredMessage: "La firma de bodega es obligatoria" }
] as const;

export const emptyPackingMaterialReturnForm: PackingMaterialReturnForm = {
    reference: "",
    responsable: "",
    observations: "",
    responsable_signature: null,
    user_signature: null,
    items: []
};
