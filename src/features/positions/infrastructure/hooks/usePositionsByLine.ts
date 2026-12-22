import { positionProvider, positionsByLineQueryKey } from "@/features/positions/positions";
import { useQuery } from "@tanstack/react-query";

export function usePositionsByLine(lineId: number) {
    return useQuery({
        queryKey: positionsByLineQueryKey(lineId),
        queryFn: () => positionProvider.getPositions('', '', lineId),
        retry: false
    });
}
