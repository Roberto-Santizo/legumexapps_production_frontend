import { saveAs } from "file-saver";
import { type Location, type NavigateFunction } from "react-router-dom";
import ExcelJS from "exceljs";
import type { ExportExcelOptions } from "@/features/shared/shared";

export const getQueryParam = (location: Location<any>, queryParam: string) => {
    const queryParams = new URLSearchParams(location.search);
    return queryParams.get(queryParam);
}

export const queryParamExists = (location: Location<any>, queryParam: string, value?: string): boolean => {
    const queryParams = new URLSearchParams(location.search);
    const show = value ? queryParams.get(queryParam) == value : !!queryParams.get(queryParam);
    return show;
}

export const handleSetQueryParam = (location: Location<any>, navigate: NavigateFunction, queryParam: string, value: string) => {
    const params = new URLSearchParams(location.search);
    params.set(queryParam, value);
    navigate({ pathname: location.pathname, search: params.toString() });
};

export const handleDeleteQueryParam = (location: Location<any>, navigate: NavigateFunction, queryParam: string) => {
    const params = new URLSearchParams(location.search);
    params.delete(queryParam);

    navigate({ pathname: location.pathname, search: params.toString() });
};

export const setQueryParams = <T extends Record<string, unknown>>(filters: T) => {
    const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => value != null && value !== '').map(([key, value]) => [key, String(value)]));
    return params;
}

export const formatDateValue = (date: Date): string => {
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');

    return `${date.getFullYear()}-${month}-${day}`;
}

export const getCurrentDate = (): string => formatDateValue(new Date());

export const parseDateValue = (value: string): Date => {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
}

const dateTimeInputFormatter = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Guatemala',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
});

const OFFSET_DATE_TIME = /:\d{2}.*(Z|[+-]\d{2}:?\d{2})$/;

const PLAIN_DATE_TIME = /^(\d{4}-\d{2}-\d{2}|\d{2}-\d{2}-\d{4})[ T](\d{2}:\d{2})/;

export const formatDateTimeInput = (date: Date): string => dateTimeInputFormatter.format(date).replace(' ', 'T');

export const toDateTimeInputValue = (value: string | null): string | null => {
    if (!value) return null;
    if (OFFSET_DATE_TIME.test(value)) return formatDateTimeInput(new Date(value));

    const match = PLAIN_DATE_TIME.exec(value);
    if (!match) return null;

    const [, date, time] = match;
    const isoDate = date[2] === '-' ? date.split('-').reverse().join('-') : date;

    return `${isoDate}T${time}`;
}

export const toDateTimePayloadValue = (value: string | null): string | null =>
    value ? `${value.replace('T', ' ')}:00` : null;

export const getIsoWeekDates = (week: number, year: number): string[] => {
    const january4th = new Date(year, 0, 4);
    const weekDayOffset = (january4th.getDay() + 6) % 7;
    const monday = new Date(year, 0, 4 - weekDayOffset + (week - 1) * 7);

    return Array.from({ length: 7 }, (_, index) => formatDateValue(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + index)));
}

export function downloadBase64File(base64: string, filename: string) {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

export async function exportToExcel<T>({ fileName, sheetName, columns, data }: ExportExcelOptions<T>) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(sheetName);

    worksheet.columns = columns.map(column => ({
        header: column.header,
        key: column.key as string,
        width: column.width ?? 20,
    }));

    worksheet.addRows(data);

    const buffer = await workbook.xlsx.writeBuffer();

    saveAs(new Blob([buffer]), `${fileName}.xlsx`);
}

export const formatNumber = (value: number | null) => (value ?? 0).toLocaleString('es-GT');

export async function downloadExcelTemplate(fileName: string, headers: string[]) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Datos');

    worksheet.columns = headers.map(header => ({
        header,
        key: header,
        width: Math.max(header.length + 6, 18),
        style: { numFmt: '@' },
    }));

    worksheet.getRow(1).font = { bold: true };

    const buffer = await workbook.xlsx.writeBuffer();

    saveAs(new Blob([buffer]), `${fileName}.xlsx`);
}

export const getCanvasPoint = (canvas: HTMLCanvasElement, event: { clientX: number; clientY: number }) => {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

export const resizeSignatureCanvas = (canvas: HTMLCanvasElement, strokeColor: string, lineWidth: number) => {
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const context = canvas.getContext('2d');
    if (!context) return null;
    context.scale(ratio, ratio);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = lineWidth;
    context.strokeStyle = strokeColor;
    context.fillStyle = strokeColor;
    return context;
}

export const canvasToPngFile = (canvas: HTMLCanvasElement, fileName: string): Promise<File | null> =>
    new Promise((resolve) => {
        canvas.toBlob((blob) => {
            resolve(blob ? new File([blob], fileName, { type: 'image/png' }) : null);
        }, 'image/png');
    });

export const getEmployeePhotoUrl = (code: string): string =>
    `${import.meta.env.VITE_PHOTOS_URL}/${encodeURIComponent(code)}.jpg`;

export const getInitials = (name: string): string =>
    name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase();

export const normalizeSearchText = (value: string): string =>
    value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

export const getTotalPages = (count: number, rowsPerPage: number): number => Math.max(1, Math.ceil(count / rowsPerPage));

export function downloadBlobFile(blob: Blob, filename: string) {
    saveAs(blob, filename);
}
