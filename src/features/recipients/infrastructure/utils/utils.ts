import type { Recipient, RecipientForm } from "@/features/recipients/recipients";

export const RECIPIENT_WEIGHT_UNIT = 'LBS';

export const RECIPIENT_MAX_WEIGHT = 999999.99;

export const formatRecipientWeight = (weight: number): string =>
    weight.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const formatRecipientCreatedAt = (createdAt: string | null): string | null => {
    if (!createdAt) return null;

    const date = new Date(createdAt.replace(' ', 'T'));
    if (Number.isNaN(date.getTime())) return createdAt;

    return date.toLocaleString('es-GT', { dateStyle: 'medium', timeStyle: 'short' });
}

export const toRecipientForm = ({ name, weight }: Recipient): RecipientForm => ({ name, weight });
