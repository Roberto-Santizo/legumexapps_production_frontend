import type { RawMaterialItem } from "@/features/raw-materials/raw-materials";
import { formatRecipientWeight, RECIPIENT_WEIGHT_UNIT, type Recipient } from "@/features/recipients/recipients";
import type { ProductCatalogOption } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export const toRawMaterialOptions = (rawMaterials: RawMaterialItem[]): ProductCatalogOption[] =>
    [...rawMaterials]
        .sort((a, b) => a.product_name.localeCompare(b.product_name))
        .map(item => ({ id: item.id, label: `${item.product_name} · ${item.code}` }));

export const toRecipientOptions = (recipients: Recipient[]): ProductCatalogOption[] =>
    [...recipients]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map(item => ({ id: item.id, label: `${item.name} · ${formatRecipientWeight(item.weight)} ${RECIPIENT_WEIGHT_UNIT}` }));

export const recipientWeightOf = (recipients: Recipient[], recipientId: number | null): number | null =>
    recipientId === null ? null : recipients.find(item => item.id === recipientId)?.weight ?? null;

export const isFilledCatalogValue = (value: string | boolean | undefined): boolean =>
    typeof value === 'string' && value !== '';
