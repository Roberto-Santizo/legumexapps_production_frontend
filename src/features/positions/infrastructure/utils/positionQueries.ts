import type { QueryClient } from "@tanstack/react-query";
import { invalidateLineQueries } from "@/features/lines/lines";

export const positionsByLineQueryKey = (lineId: number) => ['getPositionsByLine', lineId];

export const positionByIdQueryKey = (id: string) => ['getPositionById', id];

export function invalidatePositionQueries(queryClient: QueryClient, lineId: number) {
    queryClient.invalidateQueries({ queryKey: positionsByLineQueryKey(lineId) });
    queryClient.invalidateQueries({ queryKey: ['getPositionById'] });
    queryClient.invalidateQueries({ queryKey: ['getPositions'] });
    invalidateLineQueries(queryClient);
}
