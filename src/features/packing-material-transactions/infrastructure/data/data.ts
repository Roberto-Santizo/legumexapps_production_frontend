export const DELIVERY_TRANSACTION_TYPE = 1;
export const RETURN_TRANSACTION_TYPE = 2;

export const transactionTypeOptions = [
    { value: String(DELIVERY_TRANSACTION_TYPE), label: "Entrega" },
    { value: String(RETURN_TRANSACTION_TYPE), label: "Devolución" }
];
