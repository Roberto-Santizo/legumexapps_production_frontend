import type { StaffMode } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

const STAFF_MODE_DESCRIPTIONS: Record<number, string> = {
    1: 'El personal se podrá confirmar cuando se entregue el material de empaque.',
    2: 'Toca a una o varias personas y elige su actividad en la barra de abajo, o abre una actividad y agrégale personal. Mantén presionada una tarjeta para ver su foto en grande. La confirmación se hace una sola vez.',
    3: 'Toca a una o varias personas para cambiarlas de actividad, o a una sola para quitarla, mientras la tarea esté lista para ejecución. Mantén presionada una tarjeta para ver su foto en grande.',
    4: 'Toca a una o varias personas para cambiarlas de actividad, o a una sola para quitarla, mientras la tarea esté en progreso. Mantén presionada una tarjeta para ver su foto en grande.',
    5: 'La tarea finalizó. El personal queda solo para consulta. Mantén presionada una tarjeta para ver su foto en grande.',
};

export const getStaffMode = (status: number): StaffMode => {
    if (status === 2) return 'confirm';
    if (status === 3 || status === 4) return 'edit';

    return 'readonly';
};

export const getStaffModeDescription = (status: number): string => STAFF_MODE_DESCRIPTIONS[status] ?? '';

export const splitErrorMessages = (message: string): string[] =>
    message.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
