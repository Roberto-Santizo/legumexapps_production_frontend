import { useQuery } from "@tanstack/react-query";
import { linesRepositoryProvider } from "@/features/lines/lines";
import { usePermissions } from "@/features/shared/shared";

export const lineByCodeQueryKey = (code: string) => ['getLineByCode', code];

export function useLineByCode(code: string, enabled = true) {
    const { hasPermission } = usePermissions();

    return useQuery({
        queryKey: lineByCodeQueryKey(code),
        queryFn: () => linesRepositoryProvider.getLineByCode(code),
        enabled: enabled && !!code && hasPermission('lines.view'),
        retry: false
    });
}
