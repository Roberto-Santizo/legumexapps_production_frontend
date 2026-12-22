import type { BulkUploadColumn } from "@/features/shared/shared";
import type { Position } from "@/features/positions/positions";

export const countActivePositions = (positions: Position[]): number =>
    positions.filter(position => position.status).length;

export const positionsSummaryLabel = (count: number, active: number): string =>
    `${count} ${count === 1 ? 'posición' : 'posiciones'} · ${active} ${active === 1 ? 'activa' : 'activas'}`;

export const positionBulkUploadColumns: BulkUploadColumn[] = [
    { header: "Código", description: "Código del puesto, único en todo el catálogo de posiciones" },
    { header: "Actividad", description: "Nombre de una actividad asignada a la línea" },
    { header: "Línea", description: "Código de una línea existente" },
];

export const positionBulkUploadNote = (lineCode: string): string =>
    `Usa el código ${lineCode} en la columna Línea para cargar posiciones en esta línea. Las actividades deben estar asignadas a la línea antes de cargar las posiciones.`;
