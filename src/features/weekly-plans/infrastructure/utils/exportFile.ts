export const getFileNameFromDisposition = (disposition?: string | null): string | null => {
    if (!disposition) return null;

    const encoded = disposition.match(/filename\*=UTF-8''([^;]+)/i);
    if (encoded) return decodeURIComponent(encoded[1]);

    const plain = disposition.match(/filename="?([^";]+)"?/i);
    return plain ? plain[1] : null;
};

export const getBlobErrorMessage = async (data: unknown): Promise<string | undefined> => {
    if (!(data instanceof Blob)) return (data as { message?: string } | undefined)?.message;

    try {
        const parsed = JSON.parse(await data.text());
        return parsed?.message;
    } catch {
        return undefined;
    }
};

export const getWeeklyPlanExportFileName = (week: number | string, year: number | string) =>
    `Planificación Semanal ${week}-${year}.xlsx`;

export const getWeeklyPlanPackingMaterialsExportFileName = (week: number | string, year: number | string) =>
    `Materiales de Empaque ${week}-${year}.xlsx`;
