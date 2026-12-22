import type { QueryClient } from "@tanstack/react-query";
import { invalidateLineQueries } from "@/features/lines/lines";

export const lineActivitiesQueryKey = (lineCode: string) => ['getLineActivities', lineCode];

export function invalidateLineActivityQueries(queryClient: QueryClient, lineCode: string) {
    queryClient.invalidateQueries({ queryKey: lineActivitiesQueryKey(lineCode) });
    invalidateLineQueries(queryClient);
}
