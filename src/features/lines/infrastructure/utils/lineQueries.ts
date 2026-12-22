import type { QueryClient } from "@tanstack/react-query";

export const linesQueryKey = ['getLines'];

export function invalidateLineQueries(queryClient: QueryClient) {
    queryClient.invalidateQueries({ queryKey: linesQueryKey });
    queryClient.invalidateQueries({ queryKey: ['getLineByCode'] });
}
