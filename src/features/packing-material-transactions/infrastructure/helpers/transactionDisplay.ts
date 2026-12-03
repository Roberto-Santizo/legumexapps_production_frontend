import { transactionTypeOptions } from "../data/data";

export const getTransactionTypeLabel = (type: number): string =>
    transactionTypeOptions.find(option => option.value === String(type))?.label ?? "Sin tipo";

export const getTransactionSignatureUrl = (path: string): string | null =>
    path ? `${import.meta.env.VITE_AWS_BUCKET_URL}/${path}` : null;
